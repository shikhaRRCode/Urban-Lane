import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getSellerProducts } from "../../services/productService";
import Loader from "../../components/Loader";

export default function SellerProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Pagination and Search state
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce effect for search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1); // Reset to page 1 on new search
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch products effect
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await getSellerProducts({
          page,
          limit: 8, // 8 items per page
          search: debouncedSearch,
        });

        if (response.data.status_code === 200) {
          setProducts(response.data.data);
          setTotalPages(response.data.pagination.totalPages);
        } else {
          setError(response.data.message || "Failed to fetch products");
        }
      } catch (err) {
        setError("Error fetching products. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, debouncedSearch]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
    }
  };

  return (
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-text-main">My Products</h1>
          <Link
            to="/seller/create-product"
            className="bg-primary text-white font-semibold py-2 px-6 rounded-md hover:opacity-90 transition-opacity shadow-sm"
          >
            + Add New Product
          </Link>
        </div>

        <div className="bg-bg-surface border border-border-main rounded-xl shadow-sm p-6 mb-8 transition-colors duration-300">
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search products by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-1/3 px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-md mb-6">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader />
            </div>
          ) : products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <div
                    key={product._id}
                    className="border border-border-main rounded-lg overflow-hidden bg-bg-base shadow-sm hover:shadow-md transition-shadow group"
                  >
                    <div className="h-48 bg-gray-100 dark:bg-gray-800 overflow-hidden relative">
                      {product.product_image && product.product_image.length > 0 ? (
                        <img
                          src={product.product_image[0]}
                          alt={product.product_name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-text-muted">
                          No Image
                        </div>
                      )}
                      {product.product_discount > 0 && (
                        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                          {product.product_discount}% OFF
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-text-main text-lg mb-1 truncate">
                        {product.product_name}
                      </h3>
                      <p className="text-sm text-text-muted mb-2">Code: {product.product_code}</p>
                      
                      <div className="flex justify-between items-center mt-4">
                        <div>
                          {product.product_discount > 0 ? (
                            <div className="flex flex-col">
                              <span className="text-lg font-bold text-primary">₹{product.product_discount_price}</span>
                              <span className="text-sm text-text-muted line-through">₹{product.product_mrp}</span>
                            </div>
                          ) : (
                            <span className="text-lg font-bold text-text-main">₹{product.product_mrp}</span>
                          )}
                        </div>
                        <div className="text-right text-sm">
                          <p className="text-text-muted">Stock</p>
                          <p className={`font-semibold ${product.product_quantity > 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {product.product_quantity}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center mt-10 space-x-2">
                  <button
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                    className="px-4 py-2 border border-border-main rounded-md text-text-main bg-bg-base hover:bg-bg-surface disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Previous
                  </button>
                  <span className="text-text-main px-4 py-2 font-medium">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === totalPages}
                    className="px-4 py-2 border border-border-main rounded-md text-text-main bg-bg-base hover:bg-bg-surface disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 text-text-muted">
              <p className="text-xl mb-4">No products found.</p>
              <p>You haven't added any products yet, or no products match your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
