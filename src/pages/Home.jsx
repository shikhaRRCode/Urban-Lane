import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import { SkeletonCard } from "../components/Skeleton";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await getAllProducts();
      // Assume API returns { data: [products...] } inside res.data
      setProducts(res.data.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-bg-base min-h-screen transition-colors duration-300">
      
      {/* Hero Banner */}
      <div className="retro-bg-container relative border-b border-border-main transition-colors duration-300">
        <div className="retro-grid"></div>
        
        <div className="retro-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4 drop-shadow-md">
              Next-Gen Tech <br />
              <span className="text-primary">At Your Fingertips.</span>
            </h1>
            <p className="text-gray-300 text-lg mb-8 max-w-md drop-shadow">
              Upgrade your setup with our premium collection of electronics. EMI available on all major banks.
            </p>
            <Link to="/products" className="bg-primary hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-md transition-all inline-block shadow-lg hover:shadow-primary/50 hover:-translate-y-1">
              Shop Now
            </Link>
          </div>
          <div className="md:w-1/2 flex justify-center">
            {/* CT-Cart Exclusives Auto-Carousel */}
            <div className="relative w-full max-w-md h-72 rounded-xl shadow-2xl flex items-center justify-center overflow-hidden border border-gray-700/50 group bg-gray-900">
               {/* 
                  Note: Place the user-uploaded images in the 'public/images/' folder 
                  named 'phone.jpg', 'laptop.jpg', and 'headphones.jpg' 
               */}
               <div className="absolute inset-0 flex animate-[carousel_15s_ease-in-out_infinite]">
                 <img src="/images/Image-E1.jpg" alt="Exclusive Device 1" className="w-full h-full object-cover flex-shrink-0" />
                 <img src="/images/Image-E2.jpg" alt="Exclusive Device 2" className="w-full h-full object-cover flex-shrink-0" />
                 <img src="/images/Image-E3.jpg" alt="Exclusive Device 3" className="w-full h-full object-cover flex-shrink-0" />
               </div>
               
               {/* Overlay Badge */}
               <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                 <span className="text-white text-sm font-bold tracking-wider">CT-Cart Exclusives</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-text-main">Top Sellers</h2>
            <p className="text-text-muted mt-1">Our most popular items this week.</p>
          </div>
          <Link to="/products" className="text-primary hover:text-opacity-80 transition-colors text-sm font-semibold">
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="bg-red-900/50 border border-red-500 text-red-200 p-4 rounded-md text-center">
            {error}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 bg-bg-surface rounded-lg border border-border-main transition-colors duration-300">
            <h3 className="text-xl text-text-main">No products available yet!</h3>
            <p className="text-text-muted mt-2">Check back soon for amazing deals.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Taking only first 8 products for Home page */}
            {products.slice(0, 8).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
      
    </div>
  );
}
