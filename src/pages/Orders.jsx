import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getUserOrders } from "../services/orderService";
import Loader from "../components/Loader";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getUserOrders();
        setOrders(res.data.data);
      } catch (err) {
        console.error("Failed to fetch orders", err);
        setError("Failed to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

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
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-text-main mb-8">My Orders</h1>

        {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
                {error}
            </div>
        )}

        {orders.length === 0 && !error ? (
          <div className="bg-bg-surface border border-border-main rounded-xl shadow-sm p-12 text-center transition-colors duration-300">
            <div className="text-6xl mb-4 opacity-70">📦</div>
            <h2 className="text-2xl font-bold text-text-main mb-2">No orders yet</h2>
            <p className="text-text-muted mb-6">Looks like you haven't placed any orders. Start shopping!</p>
            <Link 
              to="/products"
              className="inline-block bg-primary text-white font-bold py-2 px-6 rounded-md hover:opacity-90 transition-opacity"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order._id} className="bg-bg-surface border border-border-main rounded-xl shadow-sm overflow-hidden transition-colors duration-300">
                {/* Order Header */}
                <div className="bg-bg-base border-b border-border-main p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <p className="text-sm text-text-muted font-medium mb-1">Order #{order._id}</p>
                        <p className="text-sm text-text-main font-semibold">
                            Placed on: {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm text-text-muted font-medium mb-1">Total Amount</p>
                            <p className="text-lg text-primary font-bold">₹{order.totalAmount.toLocaleString()}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.orderStatus)}`}>
                            {order.orderStatus}
                        </span>
                    </div>
                </div>

                {/* Order Items */}
                <div className="p-6">
                    <h4 className="text-sm font-bold text-text-main mb-4 uppercase tracking-wide">Items in this order</h4>
                    <div className="space-y-4">
                        {order.items.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-bg-base rounded-md border border-border-main flex-shrink-0 overflow-hidden">
                                    {item.product?.product_images?.[0] ? (
                                        <img 
                                            src={item.product.product_images[0]} 
                                            alt={item.product.product_name} 
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-xs text-text-muted">No Img</div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <Link to={`/product/${item.product?._id}`} className="text-text-main font-semibold hover:text-primary transition-colors line-clamp-1">
                                        {item.product?.product_name || 'Product unavailable'}
                                    </Link>
                                    <p className="text-sm text-text-muted mt-1">
                                        Qty: {item.quantity} × ₹{item.price.toLocaleString()}
                                    </p>
                                </div>
                                <div className="text-right font-bold text-text-main">
                                    ₹{(item.quantity * item.price).toLocaleString()}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
