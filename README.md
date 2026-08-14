# 🛒 E-Commerce Frontend — Implementation Plan
> Amazon-style | React + Vite | Connected to Day4 Backend

---

## ✅ Already Implemented

| Feature | File | Status |
|---------|------|--------|
| Login Page | `src/pages/Login.jsx` | ✅ Done |
| Create Seller Page (Admin) | `src/pages/createSeller.jsx` | ✅ Done |
| Auth Context (JWT) | `src/auth/AuthContext.jsx` | ✅ Done |
| Admin Route Guard | `src/auth/AdminRoute.jsx` | ✅ Done |
| Axios Instance (with token interceptor) | `src/api/axios.js` | ✅ Done |
| User Service | `src/services/userService.js` | ✅ Done |
| Seller Service | `src/services/sellerService.js` | ✅ Done |
| User Form Component | `src/components/UserForm.jsx` | ✅ Done |
| Loader Component (empty) | `src/components/Loader.jsx` | ✅ Done |

---

## 🔗 Backend APIs Available (Day4)

| Resource | Endpoint | Role |
|----------|----------|------|
| Register | `POST /user/register` | Public |
| Login | `POST /user/login` | Public |
| Login with OTP | `POST /user/login-with-otp` | Public |
| Update User | `PUT /user/update/:id` | Protected |
| Delete User | `DELETE /user/delete/:id` | Protected |
| Get All Users | `GET /user/users` | Protected |
| Upload PDF | `POST /user/upload` | Protected |
| Send Mail | `POST /user/send-mail` | Protected |
| Create Seller | `POST /seller/create-seller` | Admin |
| Get All Sellers | `GET /seller/get-all-sellers` | Admin |
| Get Seller by ID | `POST /seller/get-seller` | Public |
| Update Seller | `POST /seller/update-seller` | Protected |
| Delete Seller | `POST /seller/delete-seller` | Protected |
| Get Seller's Products | `POST /seller/get-all-products/:id` | Public |
| Create Product | `POST /product/create-product` | Seller |
| Find Product by Code | `POST /product/find-product-by-code` | Public |

### ⚠️ New Backend Routes Required

> These 2 routes do not exist yet and must be added to Day4 before building some pages:

| Route | Purpose |
|-------|---------|
| `GET /product/all-products` | Home page + Product Listing page |
| `POST /product/add-rating/:code` | Product reviews/ratings section |

---

## 🗺️ Full Route Structure

```
/                          →  Home Page              (Public)
/register                  →  Register Page           (Public)
/login                     →  Login Page              (Public) ✅
/products                  →  Product Listing Page    (Public)
/products/:code            →  Product Detail Page     (Public)
/cart                      →  Cart Page               (Public)
/checkout                  →  Checkout Page           (User Login Required)
/profile                   →  User Profile Page       (User Login Required)
/orders                    →  My Orders Page          (User Login Required)

/seller/dashboard          →  Seller Dashboard        (Seller Role Only)
/seller/create-product     →  Create Product Page     (Seller Role Only)
/seller/my-products        →  Seller's Products List  (Seller Role Only)

/admin/dashboard           →  Admin Dashboard         (Admin Role Only)
/admin/sellers             →  Manage Sellers          (Admin Role Only) ✅
/admin/users               →  Manage Users            (Admin Role Only)
```

---

## 📁 New Files to Create

### 🔐 Auth & Route Guards

| File | Purpose |
|------|---------|
| `src/auth/SellerRoute.jsx` | Protect Seller-only pages — checks `user.role === "Seller"` |
| `src/auth/UserRoute.jsx` | Protect pages needing any logged-in user |

---

### 📄 Pages

#### Public Pages
| File | What It Does |
|------|-------------|
| `src/pages/Register.jsx` | Registration form — `full_name`, `email`, `mobile_number`, `password`, `aadhar_number` → calls `POST /user/register` |
| `src/pages/Home.jsx` | Landing page — Hero banner, category row, deals section, featured products from `GET /product/all-products` |
| `src/pages/ProductListing.jsx` | Product grid with left sidebar filters (price, brand, EMI, return type, color) and sort dropdown |
| `src/pages/ProductDetail.jsx` | Product images, price, size/color selector, seller info, ratings, Add to Cart / Buy Now, return policy, warranty, delivery date |

#### Cart & Checkout
| File | What It Does |
|------|-------------|
| `src/pages/Cart.jsx` | Cart items from localStorage — quantity controls, price breakdown, proceed to checkout |
| `src/pages/Checkout.jsx` | Delivery address form (from `userModel.address`), order summary, payment mode selection (UI only) |

#### User Pages
| File | What It Does |
|------|-------------|
| `src/pages/Profile.jsx` | View/edit profile → `PUT /user/update/:id`, upload PDF → `POST /user/upload` |
| `src/pages/MyOrders.jsx` | Order history (placeholder — no orders backend yet) |

#### Seller Pages
| File | What It Does |
|------|-------------|
| `src/pages/seller/SellerDashboard.jsx` | Stats (total products, earnings), quick actions, products table |
| `src/pages/seller/CreateProduct.jsx` | Full product form (all `productModel` fields) → `POST /product/create-product` |
| `src/pages/seller/SellerProducts.jsx` | All products of logged-in seller → `POST /seller/get-all-products/:id` |

#### Admin Pages
| File | What It Does |
|------|-------------|
| `src/pages/admin/AdminDashboard.jsx` | Stats (total users, sellers, products), quick action cards |
| `src/pages/admin/ManageUsers.jsx` | All users table → `GET /user/users`, delete user → `DELETE /user/delete/:id` |
| `src/pages/admin/ManageSellers.jsx` | Enhanced version of existing `createSeller.jsx` + delete/edit |

---

### 🧩 Shared Components

| File | Purpose |
|------|---------|
| `src/components/Navbar.jsx` | Logo, Search bar, Cart icon (with count badge), User dropdown (role-aware) |
| `src/components/Footer.jsx` | Links, category shortcuts, copyright |
| `src/components/ProductCard.jsx` | Product thumbnail, name, rating stars, MRP + discounted price, EMI badge, Add to Cart button |
| `src/components/RatingStars.jsx` | Reusable star display (1–5) |
| `src/components/CartItem.jsx` | Cart row — image, name, size, color, qty controls, remove button |
| `src/components/CategorySidebar.jsx` | Filter checkboxes for ProductListing |
| `src/components/SellerProductCard.jsx` | Seller dashboard product row with edit/delete |
| `src/components/OrderCard.jsx` | Order summary card for MyOrders |

---

### ⚙️ Services

| File | New Functions to Add |
|------|---------------------|
| `src/services/sellerService.js` | `getSellerById()`, `updateSeller()`, `deleteSeller()`, `getSellerProducts()` |
| `src/services/productService.js` | `getAllProducts()`, `findProductByCode()`, `createProduct()`, `addRating()` |

---

### 🗃️ Context

| File | Purpose |
|------|---------|
| `src/context/CartContext.jsx` | Cart state in `localStorage` — `addToCart()`, `removeFromCart()`, `updateQuantity()`, `clearCart()`, `cartTotal`, `cartCount` |

---

### 🪝 Hooks

| File | Purpose |
|------|---------|
| `src/hooks/useProducts.js` | Fetch + filter + sort products, exposes `products`, `loading`, `error` |
| `src/hooks/useCart.js` | Convenience wrapper around `CartContext` |

---

## 🚀 Build Order (Phase by Phase)

```
Phase 1 — Foundation
  ├── CartContext
  ├── Navbar + Footer
  ├── Loader (implement spinner)
  ├── SellerRoute guard
  └── UserRoute guard

Phase 2 — Public Pages
  ├── Register page
  ├── Home page  ← needs GET /product/all-products backend route first
  ├── Product Listing page
  └── Product Detail page

Phase 3 — Cart & Checkout
  ├── CartItem component
  ├── Cart page
  └── Checkout page

Phase 4 — User Pages
  ├── Profile page
  └── My Orders page (placeholder UI)

Phase 5 — Seller Pages
  ├── Create Product page
  ├── Seller Products page
  └── Seller Dashboard

Phase 6 — Admin Pages
  ├── Admin Dashboard
  ├── Manage Users page
  └── Manage Sellers (enhance existing)

Phase 7 — Polish
  ├── ProductCard, RatingStars, badges
  ├── Responsive design (mobile)
  └── Loading skeletons
```

---

## 🛡️ Role-Based Access Summary

| Page | Admin | Seller | User | Guest |
|------|-------|--------|------|-------|
| Home, Products, Product Detail | ✅ | ✅ | ✅ | ✅ |
| Login, Register | ✅ | ✅ | ✅ | ✅ |
| Cart | ✅ | ✅ | ✅ | ✅ |
| Checkout, Profile, Orders | ✅ | ✅ | ✅ | 🔒 Login |
| Seller Dashboard / Create Product | ❌ | ✅ | ❌ | 🔒 Login |
| Admin Dashboard / Manage Users | ✅ | ❌ | ❌ | 🔒 Login |
| Create Seller / Manage Sellers | ✅ | ❌ | ❌ | 🔒 Login |

---

## 📦 Tech Stack

- **Framework**: React 18 + Vite
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios (with JWT interceptor)
- **State Management**: Context API (Auth + Cart)
- **Auth**: JWT (stored in localStorage, decoded with `jwt-decode`)
- **CSS**: Vanilla CSS / CSS Modules
- **Backend**: Node.js + Express + MongoDB (Day4)

---

## ☁️ Cloudinary Image Upload Implementation

We will use Cloudinary to store images. The database (MongoDB) will **only store the secure image URLs**, not the actual image files. This keeps the database lightweight and fast.

### 1️⃣ Backend Changes Required
- **Install Dependencies**: `npm install cloudinary multer multer-storage-cloudinary`
- **Cloudinary Config**: Create a new utility file `utility/cloudinaryConfig.js` to configure the Cloudinary SDK using environment variables (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).
- **Multer Middleware**: Create a new upload middleware (e.g., `middlewares/uploadImage.js`) using `multer-storage-cloudinary`. This will intercept file uploads and directly stream them to Cloudinary.
- **Upload Route**: Create a generic endpoint `POST /upload/image` that accepts a file, uploads it via the middleware, and returns the Cloudinary secure URL string to the frontend.

### 2️⃣ Database Schema Verification
- Ensure `productModel.js` expects strings for images: `product_image: [{ type: String }]`. (Already set up this way ✅).
- If adding profile pictures later, update `userModel.js` to include `profilePic: { type: String }`.

### 3️⃣ Frontend Flow (Example: Create Product)
1. **User Action**: The seller selects image files in `CreateProduct.jsx`.
2. **Image Upload Phase**: 
   - Before submitting the whole product form, the frontend sends the selected image files to the `POST /upload/image` backend route using `FormData`.
   - The backend uploads to Cloudinary and responds with the image URLs (e.g., `["https://res.cloudinary.com/.../img1.jpg", ...]`).
3. **Form Submission Phase**:
   - The frontend takes those Cloudinary URLs and adds them to the product data payload.
   - The frontend calls `POST /product/create-product` with the complete data (including the image links).
   - The backend saves the product document with the links in MongoDB.

*Note: This 2-step process (Upload Images -> Get URLs -> Submit Form) is the most flexible approach for React apps.*
