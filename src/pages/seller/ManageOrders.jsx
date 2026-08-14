import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getSellerOrders, updateOrderStatus } from "../../services/orderService";
import Loader from "../../components/Loader";
import { useToast } from "../../context/ToastContext";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { showToast } = useToast();

  const fetchOrders = async () => {
    try {
      const res = await getSellerOrders();
      setOrders(res.data.data);
    } catch (err) {
      console.error("Failed to fetch orders", err);
      setError("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      showToast(`Order status updated to ${newStatus}`, 'success');
      // Re-fetch to see the updated status
      fetchOrders();
    } catch (err) {
      console.error(err);
      showToast("Failed to update status", 'error');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Processing': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Shipped': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Delivered': return 'bg-green-100 text-green-800 border-green-200';
      case 'Cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="bg-bg-base min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-text-main">Manage Orders</h1>
          <Link to="/seller/dashboard" className="text-primary font-medium hover:underline flex items-center gap-1">
            <span>&larr;</span> Back to Dashboard
          </Link>
        </div>

        {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
                {error}
            </div>
        )}

        <div className="bg-bg-surface border border-border-main rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-bg-base border-b border-border-main text-text-muted text-sm uppercase tracking-wide">
                            <th className="p-4 font-semibold">Order ID</th>
                            <th className="p-4 font-semibold">Customer</th>
                            <th className="p-4 font-semibold">Date</th>
                            <th className="p-4 font-semibold">Total Amount</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border-main text-text-main">
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="p-8 text-center text-text-muted">No orders found.</td>
                            </tr>
                        ) : (
                            orders.map((order) => (
                                <tr key={order._id} className="hover:bg-bg-base/50 transition-colors">
                                    <td className="p-4 text-sm font-medium">{order._id.substring(0, 8)}...</td>
                                    <td className="p-4">
                                        <p className="font-semibold">{order.user?.full_name || "Unknown"}</p>
                                        <p className="text-xs text-text-muted">{order.user?.email}</p>
                                    </td>
                                    <td className="p-4 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4 font-bold">₹{order.totalAmount.toLocaleString()}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.orderStatus)}`}>
                                            {order.orderStatus}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <select 
                                            value={order.orderStatus}
                                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                            className="bg-bg-base border border-border-main text-text-main text-sm rounded-md focus:ring-primary focus:border-primary block w-full p-2"
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>

      </div>
    </div>
  );
}
