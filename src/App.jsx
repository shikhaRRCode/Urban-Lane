import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ManageSellers from "./pages/admin/ManageSellers";
import AdminRoute from "./auth/AdminRoute";
import UserRoute from "./auth/UserRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductListing from "./pages/ProductListing";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import CreateProduct from "./pages/seller/CreateProduct";
import SellerDashboard from "./pages/seller/SellerDashboard";
import SellerProducts from "./pages/seller/SellerProducts";
import ManageOrders from "./pages/seller/ManageOrders";
import SellerRoute from "./auth/SellerRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageProducts from "./pages/admin/ManageProducts";

// Layout component to show Navbar and Footer only for specific pages
const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* Auth routes (No Navbar/Footer) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected User Routes (No Navbar/Footer) */}
        <Route 
          path="/profile" 
          element={
            <UserRoute>
              <Profile />
            </UserRoute>
          } 
        />
        
        {/* Main layout routes (With Navbar/Footer) */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/products/:code" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          
          <Route 
            path="/orders" 
            element={
              <UserRoute>
                <Orders />
              </UserRoute>
            } 
          />
          
          {/* Protected Seller Routes */}
          <Route 
            path="/seller/dashboard" 
            element={
              <SellerRoute>
                <SellerDashboard />
              </SellerRoute>
            } 
          />
          <Route 
            path="/seller/create-product" 
            element={
              <SellerRoute>
                <CreateProduct />
              </SellerRoute>
            } 
          />
          <Route 
            path="/seller/products" 
            element={
              <SellerRoute>
                <SellerProducts />
              </SellerRoute>
            } 
          />
          <Route 
            path="/seller/orders" 
            element={
              <SellerRoute>
                <ManageOrders />
              </SellerRoute>
            } 
          />

          <Route
            path="/admin/sellers"
            element={
              <AdminRoute>
                <ManageSellers />
              </AdminRoute>
            }
          />
          <Route 
            path="/admin/dashboard" 
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <AdminRoute>
                <ManageUsers />
              </AdminRoute>
            } 
          />
          <Route 
            path="/admin/products" 
            element={
              <AdminRoute>
                <ManageProducts />
              </AdminRoute>
            } 
          />
        </Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
