import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="bg-bg-surface text-text-main shadow-sm sticky top-0 z-50 border-b border-border-main transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 ">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary tracking-wide relative right-10 ">
              CT-Cart
            </Link>
          </div>

          {/* Search Bar (Hidden on extra small screens) */}
          <div className="hidden sm:flex flex-1 mx-8">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-bg-base text-text-main px-4 py-2 rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary border border-border-main transition-colors duration-300"
            />
            <button className="bg-primary text-white px-4 py-2 rounded-r-md hover:opacity-90 transition-opacity">
              Search
            </button>
          </div>

          {/* Right Links Section (Desktop) */}
          <div className="hidden sm:flex items-center space-x-6">

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-bg-base transition-colors"
              title="Toggle Theme"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>

            {/* Cart Icon */}
            <Link to="/cart" className="relative group flex items-center">
              <span className="text-text-main hover:text-primary transition-colors font-medium">
                🛒 Cart
              </span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Dropdown / Auth Links */}
            {!user ? (
              <div className="space-x-4">
                <Link to="/login" className="text-text-main hover:text-primary transition-colors font-medium">
                  Login
                </Link>
                <Link to="/register" className="bg-primary text-white px-4 py-2 rounded-md hover:opacity-90 transition-opacity font-medium">
                  Sign Up
                </Link>
              </div>
            ) : (
              <div className="group relative cursor-pointer">
                <div className="flex items-center space-x-2 text-text-main hover:text-primary font-medium">
                  <span>👤 {user.role}</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>

                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-48 bg-bg-surface border border-border-main rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-1">
                    <Link to="/profile" className="block px-4 py-2 text-sm text-text-main hover:bg-bg-base">My Profile</Link>
                    <Link to="/orders" className="block px-4 py-2 text-sm text-text-main hover:bg-bg-base">My Orders</Link>

                    {user.role === "Admin" && (
                      <>
                        <Link to="/admin/dashboard" className="block px-4 py-2 text-sm text-text-main hover:bg-bg-base">Admin Dashboard</Link>
                        <Link to="/create-seller" className="block px-4 py-2 text-sm text-text-main hover:bg-bg-base">Manage Sellers</Link>
                      </>
                    )}
                    {user.role === "Seller" && (
                      <>
                        <Link to="/seller/dashboard" className="block px-4 py-2 text-sm text-text-main hover:bg-bg-base">Seller Dashboard</Link>
                        <Link to="/seller/products" className="block px-4 py-2 text-sm text-text-main hover:bg-bg-base">My Products</Link>
                        <Link to="/seller/orders" className="block px-4 py-2 text-sm text-text-main hover:bg-bg-base">Manage Orders</Link>
                        <Link to="/seller/create-product" className="block px-4 py-2 text-sm text-text-main hover:bg-bg-base">Add Product</Link>
                      </>
                    )}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-bg-base font-medium"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="sm:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-bg-base transition-colors"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>
            <Link to="/cart" className="relative text-text-main hover:text-primary">
              <span className="text-xl">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-text-main hover:text-primary focus:outline-none p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="sm:hidden bg-bg-surface border-t border-border-main">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-bg-base text-text-main px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-primary border border-border-main mb-4 mt-2"
            />

            {!user ? (
              <>
                <Link to="/login" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:bg-bg-base hover:text-primary">Login</Link>
                <Link to="/register" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:bg-bg-base hover:text-primary">Sign Up</Link>
              </>
            ) : (
              <>
                <div className="px-3 py-2 text-sm font-bold text-text-muted uppercase tracking-wider">Account ({user.role})</div>
                <Link to="/profile" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:bg-bg-base hover:text-primary">My Profile</Link>
                <Link to="/orders" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:bg-bg-base hover:text-primary">My Orders</Link>

                {user.role === "Admin" && (
                  <>
                    <div className="px-3 py-2 mt-2 text-sm font-bold text-text-muted uppercase tracking-wider">Admin</div>
                    <Link to="/admin/dashboard" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:bg-bg-base hover:text-primary">Dashboard</Link>
                    <Link to="/create-seller" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:bg-bg-base hover:text-primary">Manage Sellers</Link>
                  </>
                )}

                {user.role === "Seller" && (
                  <>
                    <div className="px-3 py-2 mt-2 text-sm font-bold text-text-muted uppercase tracking-wider">Seller</div>
                    <Link to="/seller/dashboard" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:bg-bg-base hover:text-primary">Dashboard</Link>
                    <Link to="/seller/products" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:bg-bg-base hover:text-primary">My Products</Link>
                    <Link to="/seller/orders" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:bg-bg-base hover:text-primary">Manage Orders</Link>
                    <Link to="/seller/create-product" onClick={closeMenu} className="block px-3 py-2 rounded-md text-base font-medium text-text-main hover:bg-bg-base hover:text-primary">Add Product</Link>
                  </>
                )}

                <button onClick={handleLogout} className="block w-full text-left px-3 py-2 mt-4 rounded-md text-base font-medium text-red-500 hover:bg-bg-base">Logout</button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
