import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUsers } from '../../services/userService';
import { getAllSellers } from '../../services/sellerService';
import { getAllProducts } from '../../services/productService';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    sellers: 0,
    products: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersRes, sellersRes, productsRes] = await Promise.all([
          getUsers(),
          getAllSellers(),
          getAllProducts({ limit: 1 }) // just need the count, if limit helps optimize
        ]);

        setStats({
          users: usersRes.data?.data?.length || 0,
          sellers: sellersRes.data?.data?.length || 0,
          products: productsRes.data?.pagination?.totalItems || productsRes.data?.data?.length || 0,
        });
      } catch (err) {
        console.error("Failed to fetch admin stats", err);
        setError("Failed to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-base flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-main">Admin Dashboard</h1>
          <p className="text-text-muted mt-2">Overview of your platform's performance and users.</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Total Users */}
          <div className="bg-bg-surface border border-border-main rounded-xl p-6 flex items-center shadow-sm">
            <div className="p-4 bg-blue-500/10 rounded-full mr-4">
              <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-text-muted">Total Users</p>
              <p className="text-2xl font-bold text-text-main">{stats.users}</p>
            </div>
          </div>

          {/* Total Sellers */}
          <div className="bg-bg-surface border border-border-main rounded-xl p-6 flex items-center shadow-sm">
            <div className="p-4 bg-green-500/10 rounded-full mr-4">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-text-muted">Total Sellers</p>
              <p className="text-2xl font-bold text-text-main">{stats.sellers}</p>
            </div>
          </div>

          {/* Total Products */}
          <div className="bg-bg-surface border border-border-main rounded-xl p-6 flex items-center shadow-sm">
            <div className="p-4 bg-purple-500/10 rounded-full mr-4">
              <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-text-muted">Total Products</p>
              <p className="text-2xl font-bold text-text-main">{stats.products}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-bold text-text-main mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link 
              to="/admin/users" 
              className="bg-bg-surface border border-border-main rounded-xl p-6 hover:shadow-md transition-shadow group flex flex-col items-center text-center"
            >
              <div className="p-4 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-main group-hover:text-primary transition-colors">Manage Users</h3>
              <p className="text-sm text-text-muted mt-2">View, edit, or remove user accounts.</p>
            </Link>

            <Link 
              to="/admin/sellers" 
              className="bg-bg-surface border border-border-main rounded-xl p-6 hover:shadow-md transition-shadow group flex flex-col items-center text-center"
            >
              <div className="p-4 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-main group-hover:text-primary transition-colors">Manage Sellers</h3>
              <p className="text-sm text-text-muted mt-2">Register new sellers or manage existing ones.</p>
            </Link>

            <Link 
              to="/admin/products" 
              className="bg-bg-surface border border-border-main rounded-xl p-6 hover:shadow-md transition-shadow group flex flex-col items-center text-center"
            >
              <div className="p-4 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-main group-hover:text-primary transition-colors">Manage Products</h3>
              <p className="text-sm text-text-muted mt-2">View and delete platform products.</p>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
