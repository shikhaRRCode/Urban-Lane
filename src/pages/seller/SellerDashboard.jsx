import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getSellerDashboardStats } from "../../services/productService";
import { useAuth } from "../../auth/AuthContext";
import Loader from "../../components/Loader";

export default function SellerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalProducts: 0, totalMRP: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getSellerDashboardStats();
        if (response.data.status_code === 200) {
          setStats(response.data.data);
        } else {
          setError(response.data.message || "Failed to fetch dashboard statistics");
        }
      } catch (err) {
        setError("Error fetching dashboard statistics. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-main">Seller Dashboard</h1>
          <p className="text-text-muted mt-2">Welcome back, {user?.name || "Seller"}!</p>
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
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {/* Total Products Card */}
            <div className="bg-bg-surface border border-border-main rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-500 ease-in-out"></div>
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-sm font-semibold text-text-muted uppercase tracking-wider">Total Products</p>
                  <p className="text-4xl font-bold text-text-main mt-2">{stats.totalProducts}</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Total Value Card */}
            <div className="bg-bg-surface border border-border-main rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-500/5 rounded-full group-hover:scale-150 transition-transform duration-500 ease-in-out"></div>
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-sm font-semibold text-text-muted uppercase tracking-wider">Inventory Value (MRP)</p>
                  <p className="text-4xl font-bold text-text-main mt-2">₹{stats.totalMRP ? stats.totalMRP.toLocaleString() : "0"}</p>
                </div>
                <div className="p-3 bg-green-500/10 rounded-full text-green-500">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Quick Actions Card */}
            <div className="bg-bg-surface border border-border-main rounded-xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <p className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">Quick Actions</p>
                <div className="flex flex-col space-y-4">
                  <Link to="/seller/create-product" className="text-primary hover:text-opacity-80 font-medium flex items-center transition-colors">
                    <span className="mr-2 text-xl leading-none">+</span> Add New Product
                  </Link>
                  <Link to="/seller/products" className="text-primary hover:text-opacity-80 font-medium flex items-center transition-colors">
                    <span className="mr-2 text-xl leading-none">→</span> View My Products
                  </Link>
                  <Link to="/seller/orders" className="text-primary hover:text-opacity-80 font-medium flex items-center transition-colors">
                    <span className="mr-2 text-xl leading-none">📦</span> Manage Orders
                  </Link>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
