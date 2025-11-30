# StyleVault - E-Commerce Clothing Store

## Project Overview
A fully functional e-commerce web application for a clothing brand built with JavaScript (Node.js, Express, React). Features include user authentication, product browsing with advanced filters, shopping cart for guests and logged-in users, checkout with order confirmation emails.

## Tech Stack
- **Frontend**: React.js with Vite, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js
- **State Management**: React Context API (AuthContext, CartContext)
- **Routing**: wouter (frontend), Express Router (backend)
- **Authentication**: JWT with HTTP-only cookies, bcrypt password hashing
- **Email**: Nodemailer (requires EMAIL_USER and EMAIL_PASS env vars for Gmail)
- **Storage**: In-memory storage (can be extended to MongoDB)

## Project Structure
```
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Filters.jsx
│   │   │   ├── CartItem.jsx
│   │   │   └── ui/           # shadcn/ui components
│   │   ├── context/          # React Context providers
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── pages/            # Route pages
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── OrderSuccess.jsx
│   │   ├── hooks/            # Custom hooks
│   │   ├── lib/              # Utilities
│   │   ├── App.jsx           # Main app component
│   │   └── main.jsx          # Entry point
│   └── index.html
├── server/                   # Backend Express application
│   ├── index.js              # Server entry point
│   ├── routes.js             # API routes
│   ├── storage.js            # In-memory data storage
│   ├── static.js             # Static file serving
│   └── vite.js               # Vite dev server setup
└── shared/
    └── schema.js             # Data model definitions
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user (protected)

### Products
- `GET /api/products` - Get products with filters, search, pagination
  - Query params: search, category, type, size, minPrice, maxPrice, sort, page, limit
- `GET /api/products/:id` - Get single product

### Cart (Protected)
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/merge` - Merge guest cart on login
- `PUT /api/cart/update` - Update item quantity
- `DELETE /api/cart/remove` - Remove item from cart
- `DELETE /api/cart/clear` - Clear entire cart

### Orders (Protected)
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get specific order

## Features
1. **User Authentication**: JWT-based auth with HTTP-only cookies
2. **Product Catalog**: 24 products across Men, Women, Kids categories
3. **Advanced Filtering**: Filter by category, type, size, price range
4. **Search**: Full-text search on product names and descriptions
5. **Shopping Cart**: Works for both guests (localStorage) and users (server-synced)
6. **Cart Merging**: Guest cart merges with user cart on login
7. **Checkout**: Complete checkout flow with address form
8. **Order Confirmation**: Email sent via Nodemailer (when configured)
9. **Responsive Design**: Mobile-friendly UI with Tailwind CSS

## Running the Application
The application runs on port 5000 with `npm run dev`, which starts both the Express backend and Vite frontend development server.

## Environment Variables (Optional)
- `EMAIL_USER` - Gmail address for sending order confirmation emails
- `EMAIL_PASS` - Gmail app password for email sending
- `JWT_SECRET` - Secret key for JWT (defaults to SESSION_SECRET if not set)

## User Preferences
- Uses JavaScript (not TypeScript) as per assignment requirements
- Frontend-focused design with shadcn/ui components
- Indian Rupee (₹) currency formatting
