

# 🛍️ Style With Me – E-Commerce Platform

A **full-stack MERN (MongoDB, Express.js, React, Node.js)** e-commerce web application designed for a modern **clothing store** with complete **admin dashboard capabilities**. Built with scalability, performance, and elegant design in mind.

---

## 🚀 Features

### 👗 User Features

* **Product Browsing:** Filter and search products by category, gender, size, color, brand, or price range.
* **Shopping Cart:** Add or remove items, select size and color.
* **User Authentication:** Secure JWT-based login and registration.
* **Checkout Process:** Place orders with shipping and payment details.
* **Order Management:** View order history and order details.
* **Responsive Design:** Mobile-first, seamless experience on all devices.

### 🧑‍💼 Admin Features

* **Dashboard Overview:** Monitor sales, orders, and product stats.
* **User Management:** Create, edit, and manage user accounts and roles.
* **Product Management:** Full CRUD operations with image uploads.
* **Order Management:** Update order status and track deliveries.
* **Inventory Control:** Manage and track product stock levels.

---

## 🛠️ Tech Stack

### Frontend

* **React 19** – Component-based UI framework
* **Redux Toolkit** – Efficient state management
* **React Router DOM** – Client-side routing
* **Tailwind CSS** – Utility-first styling
* **Axios** – Simplified API requests
* **React Icons** – Modern icons
* **Sonner** – Toast notifications

### Backend

* **Node.js & Express.js** – RESTful API framework
* **MongoDB & Mongoose** – NoSQL database and ODM
* **JWT** – Authentication and authorization
* **bcryptjs** – Password hashing
* **Cloudinary** – Cloud image storage
* **Multer** – File upload handling
* **CORS** – Cross-origin resource sharing

---

## ⚙️ Installation

### Prerequisites

* **Node.js** v18 or higher
* **MongoDB** (local or Atlas)
* **Cloudinary account** (for image uploads)

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend root:

```env
PORT=9000
MONGO_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/your-database?retryWrites=true&w=majority
JWT_SECRET=your-jwt-secret-key
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
```

Seed sample data and start the server:

```bash
npm run seed
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend root:

```env
VITE_BACKEND_URL=http://localhost:9000
```

Start the development server:

```bash
npm run dev
```

---

## 🔧 API Overview

### Authentication

* `POST /api/users/register` – Register a new user
* `POST /api/users/login` – User login
* `GET /api/users/profile` – Get user profile

### Products

* `GET /api/products` – Fetch all products with filters
* `GET /api/products/:id` – Fetch single product
* `GET /api/products/new-arrivals` – Get new arrivals
* `GET /api/products/best-seller` – Get best sellers
* `GET /api/products/similar/:id` – Fetch similar products

### Cart

* `GET /api/cart` – Retrieve user/guest cart
* `POST /api/cart` – Add item to cart
* `PUT /api/cart` – Update cart quantity
* `DELETE /api/cart` – Remove item from cart
* `POST /api/cart/merge` – Merge guest cart into user cart

### Orders & Checkout

* `POST /api/checkout` – Create checkout session
* `PUT /api/checkout/:id/pay` – Process payment
* `POST /api/checkout/:id/finalize` – Finalize order
* `GET /api/orders/my-orders` – View user orders
* `GET /api/orders/:id` – Get specific order details

### Admin

* `GET/POST/PUT/DELETE /api/admin/users` – Manage users
* `GET/POST/PUT/DELETE /api/admin/products` – Manage products
* `GET/PUT/DELETE /api/admin/orders` – Manage orders

---

## 👤 Default Admin Account

After running the seed command, log in using:

* **Email:** `admin@example.com`
* **Password:** `123456`

---

## 🎨 Highlighted Functionalities

### 🛍️ Advanced Product Filtering

Filter by multiple criteria with real-time search and sorting by price or popularity.

### 🧺 Shopping Cart

Persistent guest and user carts, quantity updates, and automatic merging on login.

### 📱 Fully Responsive Design

Mobile-first layout, touch-friendly interface, and adaptive product grids for all screen sizes.

---


