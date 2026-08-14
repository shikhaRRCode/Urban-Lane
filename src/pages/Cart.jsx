import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  // Calculate Subtotal
  const subtotal = cartItems.reduce((total, item) => {
    const price = item.product_discount_price || item.product_mrp;
    return total + price * item.qty;
  }, 0);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-bg-base flex flex-col items-center justify-center py-12 px-4 transition-colors duration-300">
        <div className="bg-bg-surface p-10 rounded-lg shadow-sm border border-border-main text-center max-w-lg w-full">
          <div className="text-6xl mb-6">🛒</div>
          <h2 className="text-3xl font-extrabold text-text-main mb-4">Your cart is empty</h2>
          <p className="text-text-muted mb-8">
            Looks like you haven't added anything to your cart yet. Discover some amazing products!
          </p>
          <Link
            to="/products"
            className="bg-primary text-white font-bold py-3 px-8 rounded-md hover:opacity-90 transition-opacity inline-block"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-3xl font-bold text-text-main mb-8">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Cart Items List */}
          <div className="w-full lg:w-2/3 space-y-4">
            {cartItems.map((item, index) => {
              const price = item.product_discount_price || item.product_mrp;
              // Generate a unique key for the item
              const itemKey = `${item.product_code}-${item.size || 'no-size'}-${item.color || 'no-color'}-${index}`;
              const imageUrl = item.product_image && item.product_image.length > 0 ? item.product_image[0] : null;

              return (
                <div key={itemKey} className="bg-bg-surface border border-border-main rounded-lg p-4 flex flex-col sm:flex-row items-center sm:items-start gap-4 transition-colors duration-300">
                  {/* Image */}
                  <div className="w-24 h-24 bg-bg-base rounded-md overflow-hidden flex-shrink-0 border border-border-main p-2">
                    {imageUrl ? (
                      <img src={imageUrl} alt={item.product_name} className="w-full h-full object-contain" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-text-muted">No Image</div>
                    )}
                  </div>

                  {/* Item Details */}
                  <div className="flex-grow text-center sm:text-left w-full">
                    <Link to={`/products/${item.product_code}`}>
                      <h3 className="text-lg font-semibold text-text-main hover:text-primary transition-colors line-clamp-1">{item.product_name}</h3>
                    </Link>
                    <div className="text-sm text-text-muted mt-1 space-x-4">
                      {item.size && <span>Size: <span className="font-medium text-text-main">{item.size}</span></span>}
                      {item.color && <span>Color: <span className="font-medium text-text-main">{item.color}</span></span>}
                    </div>
                    
                    {/* Price (Mobile only view, hidden on sm+) */}
                    <div className="mt-2 text-lg font-bold text-text-main sm:hidden">
                      ₹{price}
                    </div>
                  </div>

                  {/* Quantity & Actions */}
                  <div className="flex flex-col sm:items-end w-full sm:w-auto gap-4">
                    {/* Price (Desktop) */}
                    <div className="hidden sm:block text-xl font-bold text-text-main">
                      ₹{price}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end w-full gap-4">
                      {/* Qty Controls */}
                      <div className="flex items-center border border-border-main rounded-md bg-bg-base overflow-hidden">
                        <button 
                          onClick={() => updateQuantity(item.product_code, item.size, item.color, item.qty - 1)}
                          className="px-3 py-1 text-text-muted hover:text-text-main bg-bg-surface hover:bg-bg-base transition-colors"
                        >-</button>
                        <span className="px-4 py-1 text-text-main font-medium text-sm">{item.qty}</span>
                        <button 
                          onClick={() => updateQuantity(item.product_code, item.size, item.color, item.qty + 1)}
                          className="px-3 py-1 text-text-muted hover:text-text-main bg-bg-surface hover:bg-bg-base transition-colors"
                        >+</button>
                      </div>

                      {/* Remove Button */}
                      <button 
                        onClick={() => removeFromCart(item.product_code, item.size, item.color)}
                        className="text-red-500 hover:text-red-600 text-sm font-medium transition-colors p-2"
                        title="Remove Item"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary (Step 2 Prep) */}
          <div className="w-full lg:w-1/3">
            <div className="bg-bg-surface border border-border-main rounded-lg p-6 sticky top-24 transition-colors duration-300">
              <h2 className="text-xl font-bold text-text-main mb-6 border-b border-border-main pb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between text-text-muted">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="text-text-main font-medium">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Shipping Estimate</span>
                  <span className="text-green-500 font-medium">FREE</span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Tax Estimate</span>
                  <span className="text-text-main font-medium">₹0</span>
                </div>
              </div>

              <div className="border-t border-border-main pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-text-main">Order Total</span>
                  <span className="text-2xl font-black text-text-main">₹{subtotal}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate("/checkout")}
                className="w-full bg-primary text-white font-bold py-3 px-4 rounded-md hover:opacity-90 transition-opacity shadow-md shadow-primary/20"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
