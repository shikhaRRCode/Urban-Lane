import { useState, useEffect } from "react";
import { getAllProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";
import { SkeletonCard } from "../components/Skeleton";
import useDebounce from "../hooks/useDebounce"; // Import the custom hook

export default function ProductListing() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [sortBy, setSortBy] = useState("default");
  
  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 12;

  // 🪄 APPLY DEBOUNCE on Search Term (500ms delay)
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Common brands for demo (In real app, fetch from a /brands API)
  const brands = ["Apple", "Samsung", "Sony", "Dell", "HP", "Lenovo", "Asus"];

  useEffect(() => {
    // Whenever debouncedSearch, brand, sort, or page changes, fetch from backend!
    fetchProducts();
  }, [debouncedSearchTerm, selectedBrand, sortBy, currentPage]);

  // Reset to page 1 if filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, selectedBrand, sortBy]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await getAllProducts({
        page: currentPage,
        limit: limit,
        search: debouncedSearchTerm,
        brand: selectedBrand,
        sortBy: sortBy
      });
      
      setProducts(res.data.data || []);
      
      if (res.data.pagination) {
        setTotalPages(res.data.pagination.totalPages);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Frontend applyFilters is REMOVED! Backend does this now.

  return (
    <div className="bg-bg-base min-h-screen py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-bg-surface p-4 rounded-lg shadow-sm mb-8 border border-border-main transition-colors duration-300">
          <h1 className="text-2xl font-bold text-text-main mb-4 md:mb-0">All Products</h1>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full md:w-auto">
            {/* Search Input */}
            <input
              type="text"
              placeholder="Search products..."
              className="bg-bg-base text-text-main px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-primary border border-border-main transition-colors duration-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            
            {/* Brand Filter */}
            <select
              className="bg-bg-base text-text-main px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-primary border border-border-main transition-colors duration-300"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              <option value="">All Brands</option>
              {brands.map((brand, idx) => (
                <option key={idx} value={brand}>{brand}</option>
              ))}
            </select>

            {/* Sort Dropdown */}
            <select
              className="bg-bg-base text-text-main px-4 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-primary border border-border-main transition-colors duration-300"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Sort By: Featured</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="discount">Highest Discount</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-bg-surface rounded-lg border border-border-main shadow-sm transition-colors duration-300">
            <h3 className="text-xl text-text-main font-semibold">No products found</h3>
            <p className="text-text-muted mt-2">Try adjusting your search or filters.</p>
            <button onClick={() => { setSearchTerm(""); setSelectedBrand(""); setSortBy("default"); }} className="mt-4 text-primary hover:underline">
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-12 space-x-4">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-bg-surface text-text-main border border-border-main rounded-md hover:bg-bg-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                <span className="text-text-main font-medium">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-bg-surface text-text-main border border-border-main rounded-md hover:bg-bg-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}
