import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrement = () => {
    updateQuantity(item.productId, item.size, item.quantity + 1);
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.productId, item.size, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.productId, item.size);
  };

  return (
    <div
      className="flex gap-4 py-4 border-b border-border last:border-0"
      data-testid={`cart-item-${item.productId}-${item.size}`}
    >
      <div className="w-20 h-24 flex-shrink-0 overflow-hidden rounded-md bg-muted">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          data-testid={`img-cart-item-${item.productId}`}
        />
      </div>

      <div className="flex-1 min-w-0">
        <h3
          className="font-medium text-foreground truncate"
          data-testid={`text-cart-item-name-${item.productId}`}
        >
          {item.name}
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Size: <span className="font-medium">{item.size}</span>
        </p>
        <p
          className="text-sm font-semibold text-foreground mt-1"
          data-testid={`text-cart-item-price-${item.productId}`}
        >
          {formatPrice(item.price)}
        </p>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={handleDecrement}
              disabled={item.quantity <= 1}
              data-testid={`button-decrease-${item.productId}`}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span
              className="w-8 text-center font-medium"
              data-testid={`text-quantity-${item.productId}`}
            >
              {item.quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={handleIncrement}
              data-testid={`button-increase-${item.productId}`}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-destructive hover:text-destructive"
            onClick={handleRemove}
            data-testid={`button-remove-${item.productId}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="text-right">
        <p
          className="font-semibold text-foreground"
          data-testid={`text-cart-item-total-${item.productId}`}
        >
          {formatPrice(item.price * item.quantity)}
        </p>
      </div>
    </div>
  );
}
