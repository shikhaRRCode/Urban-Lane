import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/orderService";

export default function Checkout() {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    phone: "",
    paymentMethod: "cod"
  });
  const [error, setError] = useState(null);

  const subtotal = cartItems.reduce((total, item) => {
    const price = item.product_discount_price || item.product_mrp;
    return total + price * item.qty;
  }, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const orderItems = cartItems.map(item => ({
        product: item._id, // Assuming item has _id
        quantity: item.qty
      }));

      const shippingAddress = {
        address_line1: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: parseInt(formData.pinCode),
        nation: "Bharat"
      };

      await createOrder({
        items: orderItems,
        shippingAddress
      });

      setSuccess(true);
      clearCart();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
        <div className="max-w-md w-full bg-bg-surface p-8 rounded-lg shadow-sm border border-border-main text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-extrabold text-text-main mb-2">Order Confirmed!</h2>
          <p className="text-text-muted mb-6">
            Thank you for shopping with us. Your order will be delivered soon.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:opacity-90"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // If cart is empty and not success, redirect to cart
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-bg-base flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-bold text-text-main mb-4">Your cart is empty</h2>
        <button onClick={() => navigate("/products")} className="text-primary hover:underline">
          Go to Products
        </button>
      </div>
    );
  }

  return (
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-bold text-text-main mb-8">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Checkout Form */}
          <div className="w-full lg:w-2/3">
            <form onSubmit={handlePlaceOrder} className="bg-bg-surface border border-border-main rounded-lg p-6 lg:p-8 space-y-6 transition-colors duration-300">
              <h2 className="text-xl font-bold text-text-main border-b border-border-main pb-4">Shipping Details</h2>
              {error && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                  {error}
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text-main mb-1">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text-main mb-1">Street Address</label>
                  <textarea
                    name="address"
                    required
                    rows="3"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-main mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-main mb-1">State</label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-main mb-1">PIN Code</label>
                  <input
                    type="text"
                    name="pinCode"
                    required
                    value={formData.pinCode}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text-main mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              </div>

              <h2 className="text-xl font-bold text-text-main border-b border-border-main pb-4 pt-6">Payment Method</h2>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary bg-bg-base border-border-main focus:ring-primary"
                  />
                  <span className="text-text-main font-medium">Cash on Delivery (COD)</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer opacity-50">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    disabled
                    className="w-4 h-4 text-primary bg-bg-base border-border-main focus:ring-primary"
                  />
                  <span className="text-text-main font-medium">Online Payment <span className="text-xs text-text-muted ml-2">(Coming soon)</span></span>
                </label>
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-md text-base font-bold text-white bg-primary hover:opacity-90 focus:outline-none disabled:opacity-50 transition-all"
                >
                  {loading ? "Processing..." : `Place Order (₹${subtotal})`}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-bg-surface border border-border-main rounded-lg p-6 sticky top-24 transition-colors duration-300">
              <h2 className="text-xl font-bold text-text-main mb-6 border-b border-border-main pb-4">In your cart</h2>
              
              <div className="space-y-4 max-h-60 overflow-y-auto mb-6 pr-2">
                {cartItems.map((item, index) => {
                  const price = item.product_discount_price || item.product_mrp;
                  return (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <div className="flex-1 pr-4">
                        <p className="text-text-main font-medium truncate">{item.product_name}</p>
                        <p className="text-text-muted">Qty: {item.qty}</p>
                      </div>
                      <div className="text-text-main font-bold">₹{price * item.qty}</div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-border-main pt-4 space-y-2">
                <div className="flex justify-between text-text-muted text-sm">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-text-muted text-sm">
                  <span>Shipping</span>
                  <span className="text-green-500">Free</span>
                </div>
                <div className="flex justify-between text-text-main font-bold text-lg mt-4 pt-4 border-t border-border-main">
                  <span>Total</span>
                  <span>₹{subtotal}</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
