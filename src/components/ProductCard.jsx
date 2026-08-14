import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import RatingStars from "./RatingStars";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  // Pick first image or fallback
  const displayImage = product.product_image && product.product_image.length > 0 
      ? product.product_image[0] 
      : "https://via.placeholder.com/400x400?text=No+Image";

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating to detail page if clicked on button
    // Using first size/color if available as defaults for quick-add
    const defaultSize = product.product_size?.[0] || null;
    const defaultColor = product.product_color?.[0] || null;
    addToCart(product, 1, defaultSize, defaultColor);
    showToast(`${product.product_name} added to cart!`, 'success');
  };

  // Calculate Average Rating
  const reviews = product.product_ratings || [];
  const reviewCount = reviews.length;
  const avgRating = reviewCount > 0 
    ? reviews.reduce((sum, r) => sum + r.ratings, 0) / reviewCount 
    : 0;

  // Calculate if product is 'New' (added in last 7 days)
  const isNew = product.createdAt 
    ? (new Date() - new Date(product.createdAt)) < 7 * 24 * 60 * 60 * 1000 
    : false;

  return (
    <div className="bg-bg-surface border border-border-main rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:border-primary transition-all duration-300 flex flex-col h-full group">
      
      {/* Image Container */}
      <div className="relative block h-48 overflow-hidden bg-bg-base border-b border-border-main transition-colors duration-300">
        <Link to={`/products/${product.product_code}`}>
          <img 
            src={displayImage} 
            alt={product.product_name} 
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 p-4"
          />
        </Link>
        
        {/* Badges */}
        {isNew && (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm z-10">
            NEW
          </div>
        )}
        {product.product_discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm z-10">
            {product.product_discount}% OFF
          </div>
        )}
        {product.product_emi_availability && (
          <div className={`absolute left-2 bg-secondary text-white text-xs font-bold px-2 py-1 rounded shadow-sm z-10 ${product.product_discount > 0 ? 'top-10' : 'top-2'}`}>
            EMI Available
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        
        {/* Brand & Name */}
        <div className="text-xs text-text-muted mb-1 uppercase tracking-wider font-semibold">
          {product.product_brand_name || "Generic Brand"}
        </div>
        <Link to={`/products/${product.product_code}`}>
          <h3 className="text-lg font-semibold text-text-main mb-1 line-clamp-2 hover:text-primary transition-colors">
            {product.product_name}
          </h3>
        </Link>

        {/* Ratings */}
        <div className="mb-2">
          <RatingStars rating={avgRating} count={reviewCount} />
        </div>
        
        {/* Price Section */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-border-main mt-4 transition-colors duration-300">
          <div>
            <span className="text-xl font-bold text-text-main">
              ₹{product.product_discount_price || product.product_mrp}
            </span>
            {product.product_discount > 0 && (
              <span className="text-sm text-text-muted line-through ml-2">
                ₹{product.product_mrp}
              </span>
            )}
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="bg-primary text-white p-2 rounded hover:bg-blue-600 transition-colors"
            title="Add to Cart"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
