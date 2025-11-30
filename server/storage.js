import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";

class MemStorage {
  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.carts = new Map();
    this.orders = new Map();
    this.initializeProducts();
  }

  initializeProducts() {
    const products = [
      {
        id: randomUUID(),
        name: "Classic White T-Shirt",
        description: "A timeless white t-shirt made from 100% premium cotton. Perfect for everyday wear with a comfortable fit.",
        price: 599,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
        category: "Men",
        type: "T-shirt",
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 50,
      },
      {
        id: randomUUID(),
        name: "Black Slim Fit Jeans",
        description: "Modern slim fit jeans in classic black. Made with stretch denim for comfort and style.",
        price: 1499,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
        category: "Men",
        type: "Jeans",
        sizes: ["S", "M", "L", "XL"],
        stock: 35,
      },
      {
        id: randomUUID(),
        name: "Navy Blue Hoodie",
        description: "Cozy navy blue hoodie with kangaroo pocket. Perfect for cool evenings and casual outings.",
        price: 1299,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
        category: "Men",
        type: "Hoodie",
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 40,
      },
      {
        id: randomUUID(),
        name: "Leather Biker Jacket",
        description: "Premium leather jacket with classic biker styling. Features multiple pockets and zip details.",
        price: 4999,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
        category: "Men",
        type: "Jacket",
        sizes: ["M", "L", "XL"],
        stock: 15,
      },
      {
        id: randomUUID(),
        name: "Striped Polo Shirt",
        description: "Classic striped polo shirt with a modern fit. Great for smart casual occasions.",
        price: 899,
        image: "https://images.unsplash.com/photo-1625910513413-5fc7f0ed23b6?w=600&q=80",
        category: "Men",
        type: "T-shirt",
        sizes: ["S", "M", "L", "XL"],
        stock: 45,
      },
      {
        id: randomUUID(),
        name: "Floral Summer Dress",
        description: "Beautiful floral print dress perfect for summer. Light and flowy fabric with flattering cut.",
        price: 1799,
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80",
        category: "Women",
        type: "Dress",
        sizes: ["S", "M", "L"],
        stock: 30,
      },
      {
        id: randomUUID(),
        name: "High Waist Skinny Jeans",
        description: "Flattering high waist jeans with skinny fit. Super stretchy and comfortable all day long.",
        price: 1599,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80",
        category: "Women",
        type: "Jeans",
        sizes: ["S", "M", "L", "XL"],
        stock: 40,
      },
      {
        id: randomUUID(),
        name: "Cropped Pink Hoodie",
        description: "Trendy cropped hoodie in soft pink. Perfect for athleisure and casual styling.",
        price: 999,
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
        category: "Women",
        type: "Hoodie",
        sizes: ["S", "M", "L"],
        stock: 25,
      },
      {
        id: randomUUID(),
        name: "Denim Trucker Jacket",
        description: "Classic denim jacket with modern touches. A wardrobe essential for layering.",
        price: 2499,
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80",
        category: "Women",
        type: "Jacket",
        sizes: ["S", "M", "L", "XL"],
        stock: 20,
      },
      {
        id: randomUUID(),
        name: "V-Neck Graphic Tee",
        description: "Stylish V-neck t-shirt with artistic graphic print. Soft cotton blend fabric.",
        price: 699,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80",
        category: "Women",
        type: "T-shirt",
        sizes: ["S", "M", "L", "XL"],
        stock: 55,
      },
      {
        id: randomUUID(),
        name: "Kids Dinosaur T-Shirt",
        description: "Fun dinosaur print t-shirt that kids will love. Made from soft, durable cotton.",
        price: 399,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80",
        category: "Kids",
        type: "T-shirt",
        sizes: ["S", "M", "L"],
        stock: 60,
      },
      {
        id: randomUUID(),
        name: "Kids Blue Jeans",
        description: "Comfortable and durable jeans for active kids. Elastic waistband for easy wear.",
        price: 799,
        image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80",
        category: "Kids",
        type: "Jeans",
        sizes: ["S", "M", "L"],
        stock: 45,
      },
      {
        id: randomUUID(),
        name: "Kids Rainbow Hoodie",
        description: "Colorful rainbow hoodie that brings joy. Super soft fleece interior.",
        price: 699,
        image: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=600&q=80",
        category: "Kids",
        type: "Hoodie",
        sizes: ["S", "M", "L"],
        stock: 35,
      },
      {
        id: randomUUID(),
        name: "Grey Wool Sweater",
        description: "Warm merino wool sweater in classic grey. Perfect for cold weather layering.",
        price: 1899,
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
        category: "Men",
        type: "Sweater",
        sizes: ["S", "M", "L", "XL"],
        stock: 30,
      },
      {
        id: randomUUID(),
        name: "Khaki Cargo Shorts",
        description: "Practical cargo shorts with multiple pockets. Great for summer adventures.",
        price: 899,
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&q=80",
        category: "Men",
        type: "Shorts",
        sizes: ["S", "M", "L", "XL"],
        stock: 40,
      },
      {
        id: randomUUID(),
        name: "Little Black Dress",
        description: "Elegant little black dress for any occasion. Classic silhouette with modern details.",
        price: 2299,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80",
        category: "Women",
        type: "Dress",
        sizes: ["S", "M", "L"],
        stock: 25,
      },
      {
        id: randomUUID(),
        name: "Cashmere Blend Sweater",
        description: "Luxuriously soft cashmere blend sweater. Lightweight yet warm.",
        price: 2499,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
        category: "Women",
        type: "Sweater",
        sizes: ["S", "M", "L", "XL"],
        stock: 20,
      },
      {
        id: randomUUID(),
        name: "Athletic Running Shorts",
        description: "Breathable athletic shorts perfect for workouts. Quick-dry fabric technology.",
        price: 699,
        image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80",
        category: "Women",
        type: "Shorts",
        sizes: ["S", "M", "L"],
        stock: 50,
      },
      {
        id: randomUUID(),
        name: "Kids Puffer Jacket",
        description: "Warm puffer jacket to keep kids cozy. Water-resistant outer shell.",
        price: 1299,
        image: "https://images.unsplash.com/photo-1445796886651-d31a2c15f3c9?w=600&q=80",
        category: "Kids",
        type: "Jacket",
        sizes: ["S", "M", "L"],
        stock: 30,
      },
      {
        id: randomUUID(),
        name: "Summer Print Dress",
        description: "Adorable summer dress for little girls. Fun prints and comfortable fit.",
        price: 599,
        image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80",
        category: "Kids",
        type: "Dress",
        sizes: ["S", "M", "L"],
        stock: 40,
      },
      {
        id: randomUUID(),
        name: "Vintage Wash Denim Jacket",
        description: "Trendy vintage wash denim jacket. Perfect for layering over any outfit.",
        price: 2199,
        image: "https://images.unsplash.com/photo-1601333144130-8cbb312e7ff2?w=600&q=80",
        category: "Men",
        type: "Jacket",
        sizes: ["S", "M", "L", "XL"],
        stock: 25,
      },
      {
        id: randomUUID(),
        name: "Oversized Band Tee",
        description: "Cool oversized t-shirt with retro band graphics. Relaxed fit for comfort.",
        price: 799,
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
        category: "Men",
        type: "T-shirt",
        sizes: ["M", "L", "XL", "XXL"],
        stock: 45,
      },
      {
        id: randomUUID(),
        name: "Wrap Maxi Dress",
        description: "Elegant wrap maxi dress in solid color. Flattering silhouette for all body types.",
        price: 1999,
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80",
        category: "Women",
        type: "Dress",
        sizes: ["S", "M", "L", "XL"],
        stock: 30,
      },
      {
        id: randomUUID(),
        name: "Distressed Mom Jeans",
        description: "Trendy distressed mom jeans with relaxed fit. Vintage-inspired wash.",
        price: 1699,
        image: "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600&q=80",
        category: "Women",
        type: "Jeans",
        sizes: ["S", "M", "L"],
        stock: 35,
      },
    ];

    products.forEach((product) => {
      this.products.set(product.id, product);
    });
  }

  async getUser(id) {
    return this.users.get(id);
  }

  async getUserByEmail(email) {
    return Array.from(this.users.values()).find(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );
  }

  async createUser(userData) {
    const id = randomUUID();
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const user = {
      id,
      name: userData.name,
      email: userData.email.toLowerCase(),
      password: hashedPassword,
      role: "user",
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return { id: user.id, name: user.name, email: user.email, role: user.role };
  }

  async validatePassword(user, password) {
    return bcrypt.compare(password, user.password);
  }

  async getProducts(options = {}) {
    let products = Array.from(this.products.values());

    if (options.search) {
      const searchLower = options.search.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    if (options.category && options.category !== "All") {
      const categories = options.category.split(",");
      products = products.filter((p) => categories.includes(p.category));
    }

    if (options.type && options.type !== "All") {
      const types = options.type.split(",");
      products = products.filter((p) => types.includes(p.type));
    }

    if (options.size) {
      const sizes = options.size.split(",");
      products = products.filter((p) =>
        p.sizes.some((s) => sizes.includes(s))
      );
    }

    if (options.minPrice) {
      products = products.filter((p) => p.price >= Number(options.minPrice));
    }

    if (options.maxPrice) {
      products = products.filter((p) => p.price <= Number(options.maxPrice));
    }

    if (options.sort) {
      switch (options.sort) {
        case "price_asc":
          products.sort((a, b) => a.price - b.price);
          break;
        case "price_desc":
          products.sort((a, b) => b.price - a.price);
          break;
        case "name_asc":
          products.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "newest":
        default:
          break;
      }
    }

    const total = products.length;
    const page = Number(options.page) || 1;
    const limit = Number(options.limit) || 12;
    const startIndex = (page - 1) * limit;
    const paginatedProducts = products.slice(startIndex, startIndex + limit);

    return {
      products: paginatedProducts,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getProduct(id) {
    return this.products.get(id);
  }

  async getCart(userId) {
    return this.carts.get(userId) || { userId, items: [] };
  }

  async updateCart(userId, items) {
    const cart = { userId, items, updatedAt: new Date() };
    this.carts.set(userId, cart);
    return cart;
  }

  async clearCart(userId) {
    this.carts.delete(userId);
    return { userId, items: [] };
  }

  async decrementStock(productId, quantity) {
    const product = this.products.get(productId);
    if (product) {
      product.stock = Math.max(0, product.stock - quantity);
      this.products.set(productId, product);
    }
    return product;
  }

  async createOrder(orderData) {
    const id = randomUUID();
    const order = {
      id,
      ...orderData,
      status: "confirmed",
      orderDate: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id) {
    return this.orders.get(id);
  }

  async getUserOrders(userId) {
    return Array.from(this.orders.values()).filter(
      (order) => order.userId === userId
    );
  }
}

export const storage = new MemStorage();
