// Data models for the e-commerce application

// User model structure
export const UserSchema = {
  id: "string",
  name: "string",
  email: "string",
  password: "string (hashed)",
  role: "string (user/admin)",
  createdAt: "date"
};

// Product model structure
export const ProductSchema = {
  id: "string",
  name: "string",
  description: "string",
  price: "number",
  image: "string (URL)",
  category: "string (Men/Women/Kids)",
  type: "string (T-shirt/Hoodie/Jeans/Dress/Jacket)",
  sizes: "array of strings (S/M/L/XL/XXL)",
  stock: "number",
  createdAt: "date"
};

// Cart item structure
export const CartItemSchema = {
  productId: "string",
  name: "string",
  price: "number",
  image: "string",
  size: "string",
  quantity: "number"
};

// Cart model structure
export const CartSchema = {
  id: "string",
  userId: "string (optional for guests)",
  items: "array of CartItemSchema",
  updatedAt: "date"
};

// Order item structure
export const OrderItemSchema = {
  productId: "string",
  name: "string",
  size: "string",
  quantity: "number",
  price: "number",
  image: "string"
};

// Order model structure
export const OrderSchema = {
  id: "string",
  userId: "string",
  items: "array of OrderItemSchema",
  totalPrice: "number",
  status: "string (pending/confirmed/shipped/delivered)",
  shippingAddress: "object",
  orderDate: "date"
};

// Categories for filtering
export const CATEGORIES = ["All", "Men", "Women", "Kids"];

// Product types for filtering
export const PRODUCT_TYPES = ["All", "T-shirt", "Hoodie", "Jeans", "Dress", "Jacket", "Shorts", "Sweater"];

// Available sizes
export const SIZES = ["S", "M", "L", "XL", "XXL"];
