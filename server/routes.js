import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import { storage } from "./storage.js";

const JWT_SECRET = process.env.JWT_SECRET || process.env.SESSION_SECRET;
if (!JWT_SECRET) {
  console.warn("Warning: JWT_SECRET or SESSION_SECRET not set. Using a temporary secret for development only.");
}
const EFFECTIVE_JWT_SECRET = JWT_SECRET || require("crypto").randomBytes(32).toString("hex");
const JWT_EXPIRES_IN = "7d";

function generateToken(user) {
  return jwt.sign({ id: user.id, email: user.email }, EFFECTIVE_JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

function authMiddleware(req, res, next) {
  const token = req.cookies.jwt;
  if (!token) {
    return res.status(401).json({ message: "Not authorized" });
  }

  try {
    const decoded = jwt.verify(token, EFFECTIVE_JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}

function optionalAuth(req, res, next) {
  const token = req.cookies.jwt;
  if (token) {
    try {
      const decoded = jwt.verify(token, EFFECTIVE_JWT_SECRET);
      req.user = decoded;
    } catch (err) {
    }
  }
  next();
}

async function sendOrderEmail(order, userEmail) {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    console.log("Email credentials not configured. Skipping email send.");
    console.log("Order confirmation would be sent to:", userEmail);
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const itemsHtml = order.items
      .map(
        (item) =>
          `<tr>
            <td style="padding: 10px; border-bottom: 1px solid #eee;">
              <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 80px; object-fit: cover; border-radius: 4px;">
            </td>
            <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.size}</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.quantity}</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee;">₹${item.price * item.quantity}</td>
          </tr>`
      )
      .join("");

    const mailOptions = {
      from: emailUser,
      to: userEmail,
      subject: `Order Confirmation - #${order.id}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #3b82f6; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 20px; border-radius: 0 0 8px 8px; }
            .order-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .order-table th { background: #e5e7eb; padding: 10px; text-align: left; }
            .total { font-size: 24px; font-weight: bold; color: #3b82f6; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Thank You for Your Order!</h1>
            </div>
            <div class="content">
              <p>Hi ${order.shippingAddress.fullName},</p>
              <p>Your order has been confirmed and will be shipped soon.</p>
              
              <h3>Order Details</h3>
              <p><strong>Order ID:</strong> ${order.id}</p>
              <p><strong>Order Date:</strong> ${new Date(order.orderDate).toLocaleDateString()}</p>
              
              <h3>Items Ordered</h3>
              <table class="order-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Product</th>
                    <th>Size</th>
                    <th>Qty</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHtml}
                </tbody>
              </table>
              
              <h3>Shipping Address</h3>
              <p>
                ${order.shippingAddress.fullName}<br>
                ${order.shippingAddress.address}<br>
                ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.pincode}<br>
                Phone: ${order.shippingAddress.phone}
              </p>
              
              <p class="total">Total: ₹${order.totalPrice}</p>
              
              <div class="footer">
                <p>Thank you for shopping with StyleVault!</p>
                <p>If you have any questions, please contact our support team.</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Order confirmation email sent to:", userEmail);
  } catch (error) {
    console.error("Failed to send order email:", error);
  }
}

export async function registerRoutes(httpServer, app) {
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }

      if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
      }

      const user = await storage.createUser({ name, email, password });
      const token = generateToken(user);

      res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.status(201).json({ user });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValid = await storage.validatePassword(user, password);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = generateToken(user);

      res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.json({
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.cookie("jwt", "", {
      httpOnly: true,
      expires: new Date(0),
    });
    res.json({ message: "Logged out successfully" });
  });

  app.get("/api/auth/me", authMiddleware, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      });
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      const result = await storage.getProducts(req.query);
      res.json(result);
    } catch (error) {
      console.error("Get products error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Get product error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/api/cart", authMiddleware, async (req, res) => {
    try {
      const cart = await storage.getCart(req.user.id);
      res.json(cart);
    } catch (error) {
      console.error("Get cart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/cart/add", authMiddleware, async (req, res) => {
    try {
      const { productId, size, quantity } = req.body;
      
      const product = await storage.getProduct(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (!product.sizes.includes(size)) {
        return res.status(400).json({ message: "Invalid size" });
      }

      const cart = await storage.getCart(req.user.id);

      const existingIndex = cart.items.findIndex(
        (item) => item.productId === productId && item.size === size
      );

      if (existingIndex >= 0) {
        cart.items[existingIndex].quantity += quantity;
      } else {
        cart.items.push({ 
          productId, 
          name: product.name, 
          price: product.price, 
          image: product.image, 
          size, 
          quantity 
        });
      }

      const updatedCart = await storage.updateCart(req.user.id, cart.items);
      res.json(updatedCart);
    } catch (error) {
      console.error("Add to cart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/cart/merge", authMiddleware, async (req, res) => {
    try {
      const { items: localItems } = req.body;
      const cart = await storage.getCart(req.user.id);

      for (const localItem of localItems) {
        const product = await storage.getProduct(localItem.productId);
        if (!product) continue;
        
        if (!product.sizes.includes(localItem.size)) continue;

        const existingIndex = cart.items.findIndex(
          (item) =>
            item.productId === localItem.productId && item.size === localItem.size
        );

        if (existingIndex >= 0) {
          cart.items[existingIndex].quantity += localItem.quantity;
        } else {
          cart.items.push({
            productId: localItem.productId,
            name: product.name,
            price: product.price,
            image: product.image,
            size: localItem.size,
            quantity: localItem.quantity,
          });
        }
      }

      const updatedCart = await storage.updateCart(req.user.id, cart.items);
      res.json(updatedCart);
    } catch (error) {
      console.error("Merge cart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.put("/api/cart/update", authMiddleware, async (req, res) => {
    try {
      const { productId, size, quantity } = req.body;
      const cart = await storage.getCart(req.user.id);

      const itemIndex = cart.items.findIndex(
        (item) => item.productId === productId && item.size === size
      );

      if (itemIndex >= 0) {
        cart.items[itemIndex].quantity = quantity;
      }

      const updatedCart = await storage.updateCart(req.user.id, cart.items);
      res.json(updatedCart);
    } catch (error) {
      console.error("Update cart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.delete("/api/cart/remove", authMiddleware, async (req, res) => {
    try {
      const { productId, size } = req.body;
      const cart = await storage.getCart(req.user.id);

      cart.items = cart.items.filter(
        (item) => !(item.productId === productId && item.size === size)
      );

      const updatedCart = await storage.updateCart(req.user.id, cart.items);
      res.json(updatedCart);
    } catch (error) {
      console.error("Remove from cart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.delete("/api/cart/clear", authMiddleware, async (req, res) => {
    try {
      const cart = await storage.clearCart(req.user.id);
      res.json(cart);
    } catch (error) {
      console.error("Clear cart error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.post("/api/orders", authMiddleware, async (req, res) => {
    try {
      const { items, shippingAddress } = req.body;

      if (!items || items.length === 0) {
        return res.status(400).json({ message: "No items in order" });
      }

      if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.email || 
          !shippingAddress.phone || !shippingAddress.address || !shippingAddress.city || 
          !shippingAddress.state || !shippingAddress.pincode) {
        return res.status(400).json({ message: "Complete shipping address is required" });
      }

      const validatedItems = [];
      let calculatedTotal = 0;

      for (const item of items) {
        const product = await storage.getProduct(item.productId);
        if (!product) {
          return res.status(400).json({ message: `Product not found: ${item.productId}` });
        }

        if (!product.sizes.includes(item.size)) {
          return res.status(400).json({ message: `Invalid size ${item.size} for product ${product.name}` });
        }

        if (item.quantity < 1 || item.quantity > product.stock) {
          return res.status(400).json({ 
            message: `Insufficient stock for ${product.name}. Available: ${product.stock}` 
          });
        }

        validatedItems.push({
          productId: product.id,
          name: product.name,
          size: item.size,
          quantity: item.quantity,
          price: product.price,
          image: product.image,
        });

        calculatedTotal += product.price * item.quantity;
      }

      const shipping = calculatedTotal >= 1000 ? 0 : 99;
      calculatedTotal += shipping;

      for (const item of validatedItems) {
        await storage.decrementStock(item.productId, item.quantity);
      }

      const order = await storage.createOrder({
        userId: req.user.id,
        items: validatedItems,
        shippingAddress,
        totalPrice: calculatedTotal,
      });

      await storage.clearCart(req.user.id);

      sendOrderEmail(order, shippingAddress.email);

      res.status(201).json(order);
    } catch (error) {
      console.error("Create order error:", error);
      res.status(500).json({ message: error.message || "Server error" });
    }
  });

  app.get("/api/orders/:id", authMiddleware, async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      if (order.userId !== req.user.id) {
        return res.status(403).json({ message: "Not authorized to view this order" });
      }

      res.json(order);
    } catch (error) {
      console.error("Get order error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/api/orders", authMiddleware, async (req, res) => {
    try {
      const orders = await storage.getUserOrders(req.user.id);
      res.json(orders);
    } catch (error) {
      console.error("Get orders error:", error);
      res.status(500).json({ message: "Server error" });
    }
  });

  return httpServer;
}
