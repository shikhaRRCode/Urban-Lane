import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllSellers, deleteSeller, createSeller } from '../../services/sellerService';
import { updateUser } from '../../services/userService';
import { useToast } from '../../context/ToastContext';

export default function ManageSellers() {
  const navigate = useNavigate();
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(null);
  const { showToast } = useToast();
  
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    mobile_number: "",
    password: "",
    aadhar_number: "",
    role: "seller",
  });
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState("");

  const fetchSellers = async () => {
    try {
      setLoading(true);
      const res = await getAllSellers();
      setSellers(res.data?.data || []);
    } catch (err) {
      setError('Failed to fetch sellers');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this seller?')) {
      return;
    }
    try {
      setActionLoading(id);
      await deleteSeller(id);
      setSellers(sellers.filter((seller) => seller._id !== id));
      showToast('Seller deleted successfully', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete seller', 'error');
    } finally {
      setActionLoading(null);
    }
  };

  const handleQuickUpdate = async (sellerId, userId, field, value) => {
    try {
      setActionLoading(sellerId);
      // KYC status is on the User model now, so we use updateUser with the user's ID
      await updateUser(userId, { [field]: value });
      
      // Update local state by modifying the nested user object
      setSellers(sellers.map(s => {
        if (s._id === sellerId) {
          return { ...s, user: { ...s.user, [field]: value } };
        }
        return s;
      }));
      showToast(`Seller KYC status updated successfully`, 'success');
    } catch (err) {
      showToast(err.response?.data?.message || `Failed to update ${field}`, 'error');
      fetchSellers();
    } finally {
      setActionLoading(null);
    }
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setCreateLoading(true);
    setCreateError("");
    try {
      await createSeller({
        ...form,
        mobile_number: Number(form.mobile_number),
        aadhar_number: Number(form.aadhar_number),
      });
      setShowCreateForm(false);
      setForm({
        first_name: "",
        last_name: "",
        email: "",
        mobile_number: "",
        password: "",
        aadhar_number: "",
        role: "seller",
      });
      fetchSellers();
    } catch (err) {
      setCreateError(err.response?.data?.message || "Failed to create seller");
    } finally {
      setCreateLoading(false);
    }
  };

  if (loading && sellers.length === 0) {
    return (
      <div className="min-h-screen bg-bg-base flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-main">Manage Sellers</h1>
            <p className="text-text-muted mt-2">View, onboard, suspend, or remove sellers.</p>
          </div>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-primary text-white px-4 py-2 rounded-md font-medium hover:opacity-90 transition-opacity"
          >
            {showCreateForm ? "Cancel" : "+ Onboard Seller"}
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {/* Create Form Section */}
        {showCreateForm && (
          <div className="bg-bg-surface border border-border-main rounded-xl shadow-sm p-6 mb-8 animate-fadeIn">
            <h2 className="text-xl font-bold text-text-main mb-4">Onboard New Seller</h2>
            {createError && (
              <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-md mb-4 text-sm">
                {createError}
              </div>
            )}
            <form onSubmit={handleCreateSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                name="first_name"
                value={form.first_name}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:ring-1 focus:ring-primary"
              />
              <input
                type="text"
                placeholder="Last Name"
                name="last_name"
                value={form.last_name}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:ring-1 focus:ring-primary"
              />
              <input
                type="email"
                placeholder="Email Address"
                name="email"
                value={form.email}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:ring-1 focus:ring-primary"
              />
              <input
                type="text"
                placeholder="Mobile Number"
                name="mobile_number"
                value={form.mobile_number}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:ring-1 focus:ring-primary"
              />
              <input
                type="text"
                placeholder="Aadhar Number"
                name="aadhar_number"
                value={form.aadhar_number}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:ring-1 focus:ring-primary"
              />
              <input
                type="password"
                placeholder="Temporary Password"
                name="password"
                value={form.password}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:ring-1 focus:ring-primary"
              />
              <div className="md:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={createLoading}
                  className="w-full bg-primary text-white font-bold py-2 rounded-md hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {createLoading ? "Creating..." : "Create Seller Account"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Sellers Table */}
        <div className="bg-bg-surface border border-border-main rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-bg-base border-b border-border-main">
                  <th className="py-4 px-6 text-sm font-semibold text-text-muted">Name</th>
                  <th className="py-4 px-6 text-sm font-semibold text-text-muted">Email</th>
                  <th className="py-4 px-6 text-sm font-semibold text-text-muted">Aadhar</th>
                  <th className="py-4 px-6 text-sm font-semibold text-text-muted">Status (KYC)</th>
                  <th className="py-4 px-6 text-sm font-semibold text-text-muted text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-main">
                {sellers.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-text-muted">
                      No sellers found.
                    </td>
                  </tr>
                ) : (
                  sellers.map((seller) => {
                    const u = seller.user || {};
                    return (
                    <tr key={seller._id} className="hover:bg-bg-base/50 transition-colors">
                      <td className="py-4 px-6">
                        <p className="font-medium text-text-main">{u.full_name || 'N/A'}</p>
                        <p className="text-xs text-text-muted mt-1">{u.mobile_number || 'N/A'}</p>
                      </td>
                      <td className="py-4 px-6 text-sm text-text-main">
                        {u.email || 'N/A'}
                      </td>
                      <td className="py-4 px-6 text-sm text-text-main">
                        {u.aadhar_number || 'N/A'}
                      </td>
                      <td className="py-4 px-6">
                        <select
                          value={u.aadhar_kyc_status ? 'verified' : 'pending'}
                          disabled={actionLoading === seller._id}
                          onChange={(e) => handleQuickUpdate(seller._id, u._id, 'aadhar_kyc_status', e.target.value === 'verified')}
                          className={`border text-sm rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary ${
                            u.aadhar_kyc_status 
                              ? 'bg-green-500/10 border-green-500/30 text-green-500'
                              : 'bg-yellow-500/10 border-yellow-500/30 text-yellow-500'
                          }`}
                        >
                          <option value="pending">Pending</option>
                          <option value="verified">Verified</option>
                        </select>
                      </td>
                      <td className="py-4 px-6 text-right space-x-2">
                        <button
                          onClick={() => navigate(`/admin/products?sellerEmail=${u.email}`)}
                          className="text-blue-500 hover:text-blue-700 transition-colors font-medium text-sm bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1.5 rounded-md"
                        >
                          View Products
                        </button>
                        <button
                          onClick={() => handleDelete(seller._id)}
                          disabled={actionLoading === seller._id}
                          className="text-red-500 hover:text-red-700 disabled:opacity-50 transition-colors font-medium text-sm bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 rounded-md"
                        >
                          {actionLoading === seller._id ? 'Processing...' : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  )})
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
