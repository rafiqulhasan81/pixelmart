# PixelMart – Digital Product Marketplace

PixelMart is a full-stack digital product marketplace where users can explore digital products, discover creators, and manage their own digital products through dedicated dashboards.

The platform is designed with separate experiences for Buyers, Sellers, and Admins, providing a structured environment for digital product discovery, selling, and management.

## ✨ Key Features

### 👤 User Authentication & Roles
- Secure authentication using Better Auth.
- Email and password-based login and registration.
- Role-based access control.
- Three user roles:
  - **Buyer** – Explore and purchase digital products.
  - **Seller** – Manage products and seller activities.
  - **Admin** – Manage users, products, and platform activities.

### 🛍️ Product Marketplace
- Browse and explore digital products.
- View product details.
- Search products.
- Filter products by category and price.
- Sort products.
- Discover featured and trending products.

### 🧑‍💻 Seller Dashboard
- Manage personal products.
- Add new digital products.
- Update and delete products.
- Upload product cover images and preview images.
- Manage seller-related activities.

### 🛡️ Admin Dashboard
- Manage platform users.
- Manage products.
- Manage orders.
- Access administrative operations.

### 🖼️ Image & File Storage
- Supabase Storage integration.
- Separate storage buckets for digital product files and product images.
- Support for JPG, JPEG, PNG, and WebP images.
- Multiple product preview images.

### 💳 Payment & Orders
- Payment and order management architecture.
- Payment API integration.
- Designed to support a connected checkout and payment workflow.

## 🧰 Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Better Auth

### Storage & Services
- Supabase Storage
- MongoDB Atlas

### Deployment
- Vercel

## 🏗️ Project Architecture

PixelMart uses a separate frontend and backend architecture.

```text
PixelMart
│
├── Frontend (Next.js)
│   ├── Authentication
│   ├── Marketplace
│   ├── Product Details
│   ├── Seller Dashboard
│   └── Admin Dashboard
│
└── Backend (Express.js)
    ├── Authentication
    ├── User Management
    ├── Product Management
    ├── Seller Applications
    ├── Order Management
    ├── Reviews
    ├── Payment APIs
    └── Admin APIs
```

## 📂 Backend API Modules

The backend is organized into separate API modules:

- Authentication
- Seller Applications
- Products
- Public Creators
- Product Details
- Orders
- Reviews
- Admin Users
- Admin Orders
- Admin Products
- Payments

## ⚙️ Getting Started

Follow these steps to run the frontend locally.

### 1. Clone the Repository

```bash
git clone https://github.com/rafiqulhasan81/pixelmart.git
```

### 2. Navigate to the Project Directory

```bash
cd pixelmart
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_API_URL=your_backend_api_url
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Use your actual backend URL when connecting to the deployed backend.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Backend Environment Configuration

The backend requires its own environment configuration. Add the appropriate values to the backend `.env` file.

Typical configuration includes:

```env
PORT=5000
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=your_backend_url

MONGODB_URI=your_mongodb_connection_string

SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_BUCKET_NAME=your_digital_product_bucket
SUPABASE_IMAGE_BUCKET_NAME=your_product_image_bucket
```

Add payment gateway credentials according to the backend payment configuration.

**Important:** Never commit `.env` files, database credentials, secret keys, or payment credentials to GitHub.

## 🌐 Live Demo

**Frontend:** https://pixelmart-sooty.vercel.app

**Backend:** https://pixelmart-server-eta.vercel.app

## 👨‍💻 Developer

**Rafiqul Hasan**

Full-Stack Web Developer

- GitHub: [@rafiqulhasan81](https://github.com/rafiqulhasan81)
- LinkedIn: [Rafiqul Hasan](https://linkedin.com/in/rafiqulhasan81)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback.

**PixelMart – Discover, Create & Sell Digital Products.**