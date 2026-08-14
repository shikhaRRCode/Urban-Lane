import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllProducts, deleteProduct } from '../../services/productService';
import { useToast } from '../../context/ToastContext';

export default function ManageProducts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sellerEmailQuery = searchParams.get('sellerEmail') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(null);
  const { showToast } = useToast();

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  });

  const fetchProducts = async (page = 1, email = sellerEmailQuery) => {
    try {
      setLoading(true);
      const res = await getAllProducts({ page, limit: 12, sellerEmail: email });
      setProducts(res.data?.data || []);
      setPagination(res.data?.pagination || { currentPage: 1, totalPages: 1, totalItems: 0 });
    } catch (err) {
      setError('Failed to fetch products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(1, sellerEmailQuery);
  }, [sellerEmailQuery]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
      return;
    }
    try {
      setActionLoading(id);
      await deleteProduct(id);
      setProducts(products.filter((p) => p._id !== id));
      showToast('Product deleted successfully', 'success');
      // Optionally adjust pagination if needed
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete product', 'error');
    } finally {
      setActionLoading(null);
    }
  };

  const clearFilter = () => {
    setSearchParams({});
  };

  return (
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-text-main">Manage Products</h1>
            <p className="text-text-muted mt-2">View and manage products across the platform.</p>
          </div>
          {sellerEmailQuery && (
            <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-md">
              <span className="font-medium text-sm">Filtering by Seller: {sellerEmailQuery}</span>
              <button onClick={clearFilter} className="hover:text-red-500 font-bold ml-2">
                &times;
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        <div className="bg-bg-surface border border-border-main rounded-xl shadow-sm overflow-hidden">
          {loading && products.length === 0 ? (
            <div className="py-12 flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-bg-base border-b border-border-main">
                    <th className="py-4 px-6 text-sm font-semibold text-text-muted">Product</th>
                    <th className="py-4 px-6 text-sm font-semibold text-text-muted">Code</th>
                    <th className="py-4 px-6 text-sm font-semibold text-text-muted">Seller Email</th>
                    <th className="py-4 px-6 text-sm font-semibold text-text-muted">Price</th>
                    <th className="py-4 px-6 text-sm font-semibold text-text-muted text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-main">
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="py-8 text-center text-text-muted">
                        No products found.
                      </td>
                    </tr>
                  ) : (
                    products.map((product) => (
                      <tr key={product._id} className="hover:bg-bg-base/50 transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded bg-bg-base overflow-hidden border border-border-main flex-shrink-0">
                              {product.product_images && product.product_images.length > 0 ? (
                                <img src={product.product_images[0]} alt={product.product_name} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-text-muted text-xs">No img</div>
                              )}
                            </div>
                            <div>
                              <p className="font-medium text-text-main line-clamp-1">{product.product_name}</p>
                              <p className="text-xs text-text-muted mt-1">{product.product_brand_name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-sm text-text-main">
                          {product.product_code}
                        </td>
                        <td className="py-4 px-6 text-sm text-text-main">
                          {product.sellerEmail || 'N/A'}
                        </td>
                        <td className="py-4 px-6 text-sm text-text-main">
                          ₹{product.product_mrp}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => handleDelete(product._id)}
                            disabled={actionLoading === product._id}
                            className="text-red-500 hover:text-red-700 disabled:opacity-50 transition-colors font-medium text-sm bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 rounded-md"
                          >
                            {actionLoading === product._id ? 'Deleting...' : 'Delete'}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-between items-center py-4 px-6 border-t border-border-main bg-bg-base">
              <span className="text-sm text-text-muted">
                Showing page {pagination.currentPage} of {pagination.totalPages} ({pagination.totalItems} total items)
              </span>
              <div className="flex gap-2">
                <button 
                  disabled={pagination.currentPage === 1 || loading}
                  onClick={() => fetchProducts(pagination.currentPage - 1)}
                  className="px-3 py-1 text-sm border border-border-main rounded disabled:opacity-50 hover:bg-bg-surface text-text-main"
                >
                  Previous
                </button>
                <button 
                  disabled={pagination.currentPage === pagination.totalPages || loading}
                  onClick={() => fetchProducts(pagination.currentPage + 1)}
                  className="px-3 py-1 text-sm border border-border-main rounded disabled:opacity-50 hover:bg-bg-surface text-text-main"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
