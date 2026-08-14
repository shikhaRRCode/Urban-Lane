import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { findProductByCode } from "../services/productService";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function ProductDetail() {
  const { code } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Selection states
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await findProductByCode({ product_code: code });
        if (res.data.status_code === 200 || res.data.message === "Product Found") {
          const prodData = res.data.data;
          setProduct(prodData);
          
          // Set defaults
          if (prodData.product_size?.length > 0) setSelectedSize(prodData.product_size[0]);
          if (prodData.product_color?.length > 0) setSelectedColor(prodData.product_color[0]);
          if (prodData.product_image?.length > 0) setActiveImage(prodData.product_image[0]);
        } else {
          setError(res.data.message);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch product details.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [code]);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    showToast(`${quantity} item(s) added to cart!`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    navigate("/cart");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-base flex justify-center items-center transition-colors duration-300">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-bg-base flex justify-center items-center text-text-main transition-colors duration-300">
        <div className="bg-red-900/10 p-8 rounded-lg border border-red-500 text-center">
          <h2 className="text-2xl font-bold mb-2 text-red-500">Error</h2>
          <p>{error || "Product not found"}</p>
          <button onClick={() => navigate("/products")} className="mt-4 text-primary hover:underline">
            ← Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="text-sm text-text-muted mb-6">
          <span onClick={() => navigate("/")} className="cursor-pointer hover:text-primary transition-colors">Home</span> / 
          <span onClick={() => navigate("/products")} className="cursor-pointer hover:text-primary transition-colors mx-2">Products</span> / 
          <span className="text-text-main font-medium mx-2">{product.product_name}</span>
        </div>

        <div className="bg-bg-surface border border-border-main rounded-xl p-6 lg:p-10 shadow-sm flex flex-col lg:flex-row gap-10 transition-colors duration-300">
          
          {/* Left Column: Images */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="w-full h-96 bg-bg-base rounded-lg overflow-hidden border border-border-main mb-4 flex justify-center items-center transition-colors duration-300 p-4">
              {activeImage ? (
                <img src={activeImage} alt={product.product_name} className="max-w-full max-h-full object-contain" />
              ) : (
                <span className="text-text-muted">No Image Available</span>
              )}
            </div>
            
            {/* Thumbnails */}
            {product.product_image && product.product_image.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto py-2">
                {product.product_image.map((img, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setActiveImage(img)}
                    className={`flex-shrink-0 w-20 h-20 rounded-md border-2 overflow-hidden bg-bg-base transition-colors ${activeImage === img ? 'border-primary' : 'border-border-main hover:border-gray-400'}`}
                  >
                    <img src={img} className="w-full h-full object-contain p-1" alt="thumbnail" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Details */}
          <div className="w-full lg:w-1/2 flex flex-col text-text-main">
            <div className="text-primary text-sm font-bold uppercase tracking-widest mb-1">
              {product.product_brand_name}
            </div>
            <h1 className="text-3xl font-extrabold mb-4">{product.product_name}</h1>
            
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-4xl font-black text-text-main">₹{product.product_discount_price || product.product_mrp}</span>
              {product.product_discount > 0 && (
                <>
                  <span className="text-xl text-text-muted line-through">₹{product.product_mrp}</span>
                  <span className="bg-red-500/10 text-red-500 border border-red-500/30 px-2 py-1 rounded-md text-sm font-bold">
                    {product.product_discount}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="text-text-muted mb-8 leading-relaxed">
              {product.product_description || "No description available for this product."}
            </p>

            {/* Options */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {/* Size */}
              {product.product_size && product.product_size.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">Size</label>
                  <select 
                    value={selectedSize} 
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="w-full bg-bg-base border border-border-main text-text-main rounded-md py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  >
                    {product.product_size.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              )}
              
              {/* Color */}
              {product.product_color && product.product_color.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-text-muted mb-2">Color</label>
                  <select 
                    value={selectedColor} 
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-full bg-bg-base border border-border-main text-text-main rounded-md py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  >
                    {product.product_color.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 mt-auto">
              <div className="flex items-center border border-border-main rounded-md bg-bg-base transition-colors">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-text-muted hover:text-text-main transition-colors">-</button>
                <span className="px-4 py-3 font-semibold">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 text-text-muted hover:text-text-main transition-colors">+</button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-bg-surface border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors font-bold py-3 px-6 rounded-md"
              >
                Add to Cart
              </button>
              <button 
                onClick={handleBuyNow}
                className="flex-1 bg-primary text-white hover:opacity-90 transition-opacity font-bold py-3 px-6 rounded-md shadow-lg shadow-primary/20"
              >
                Buy Now
              </button>
            </div>
            
            {/* Meta info */}
            <div className="mt-8 pt-6 border-t border-border-main grid grid-cols-2 gap-4 text-sm text-text-muted transition-colors">
              <div className="flex items-center"><span className="text-text-main font-semibold mr-2">Warranty:</span> {product.product_warranty || 'N/A'}</div>
              <div className="flex items-center"><span className="text-text-main font-semibold mr-2">Returns:</span> {product.product_return_type || 'N/A'}</div>
              <div className="flex items-center">
                <span className="text-text-main font-semibold mr-2">EMI:</span> 
                {product.product_emi_availability ? <span className="text-secondary font-bold">Available</span> : 'Not Available'}
              </div>
              <div className="flex items-center"><span className="text-text-main font-semibold mr-2">Stock:</span> {product.product_quantity > 0 ? 'In Stock' : 'Out of Stock'}</div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
