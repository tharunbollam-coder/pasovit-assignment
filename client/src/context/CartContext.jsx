import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { apiRequest } from "@/lib/queryClient";

const CartContext = createContext(null);

const CART_STORAGE_KEY = "clothing_store_cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      syncCartWithServer();
    } else {
      loadCartFromLocalStorage();
    }
  }, [user]);

  const loadCartFromLocalStorage = () => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        setItems(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error("Failed to load cart from localStorage:", error);
    }
  };

  const saveCartToLocalStorage = (cartItems) => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Failed to save cart to localStorage:", error);
    }
  };

  const syncCartWithServer = async () => {
    setLoading(true);
    try {
      const localCart = localStorage.getItem(CART_STORAGE_KEY);
      const localItems = localCart ? JSON.parse(localCart) : [];

      if (localItems.length > 0) {
        await apiRequest("POST", "/api/cart/merge", { items: localItems });
        localStorage.removeItem(CART_STORAGE_KEY);
      }

      const res = await fetch("/api/cart", { credentials: "include" });
      if (res.ok) {
        const data = await res.json();
        setItems(data.items || []);
      }
    } catch (error) {
      console.error("Failed to sync cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product, size, quantity = 1) => {
    const newItem = {
      productId: product.id || product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      quantity,
    };

    if (user) {
      try {
        const res = await apiRequest("POST", "/api/cart/add", newItem);
        const data = await res.json();
        setItems(data.items || []);
      } catch (error) {
        console.error("Failed to add to cart:", error);
      }
    } else {
      setItems((prevItems) => {
        const existingIndex = prevItems.findIndex(
          (item) => item.productId === newItem.productId && item.size === newItem.size
        );

        let updatedItems;
        if (existingIndex >= 0) {
          updatedItems = prevItems.map((item, index) =>
            index === existingIndex
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          updatedItems = [...prevItems, newItem];
        }

        saveCartToLocalStorage(updatedItems);
        return updatedItems;
      });
    }
  };

  const updateQuantity = async (productId, size, quantity) => {
    if (quantity < 1) return;

    if (user) {
      try {
        const res = await apiRequest("PUT", "/api/cart/update", { productId, size, quantity });
        const data = await res.json();
        setItems(data.items || []);
      } catch (error) {
        console.error("Failed to update cart:", error);
      }
    } else {
      setItems((prevItems) => {
        const updatedItems = prevItems.map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity }
            : item
        );
        saveCartToLocalStorage(updatedItems);
        return updatedItems;
      });
    }
  };

  const removeFromCart = async (productId, size) => {
    if (user) {
      try {
        const res = await apiRequest("DELETE", "/api/cart/remove", { productId, size });
        const data = await res.json();
        setItems(data.items || []);
      } catch (error) {
        console.error("Failed to remove from cart:", error);
      }
    } else {
      setItems((prevItems) => {
        const updatedItems = prevItems.filter(
          (item) => !(item.productId === productId && item.size === size)
        );
        saveCartToLocalStorage(updatedItems);
        return updatedItems;
      });
    }
  };

  const clearCart = async () => {
    if (user) {
      try {
        await apiRequest("DELETE", "/api/cart/clear");
        setItems([]);
      } catch (error) {
        console.error("Failed to clear cart:", error);
      }
    } else {
      setItems([]);
      localStorage.removeItem(CART_STORAGE_KEY);
    }
  };

  const getCartTotal = () => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return items.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getCartTotal,
        getCartCount,
        syncCartWithServer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
