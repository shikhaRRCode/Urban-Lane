import { useState, useEffect } from 'react';
import { getUsers, deleteUser, updateUser } from '../../services/userService';
import { useToast } from '../../context/ToastContext';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(null); // stores the ID of the user being updated/deleted
  const { showToast } = useToast();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getUsers();
      setUsers(res.data?.data || []);
    } catch (err) {
      setError('Failed to fetch users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }
    try {
      setActionLoading(id);
      await deleteUser(id);
      // Remove from UI
      setUsers(users.filter((user) => user._id !== id));
      showToast('User deleted successfully', 'success');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete user', 'error');
    } finally {
      setActionLoading(null);
    }
  };

  // Highly optimized: Admins can update status or role directly from the table dropdowns
  // This keeps the admin flow fast. A separate full form will be built later for the user profile page.
  const handleQuickUpdate = async (id, field, value) => {
    try {
      setActionLoading(id);
      await updateUser(id, { [field]: value });
      // Update UI state
      setUsers(users.map(user => user._id === id ? { ...user, [field]: value } : user));
      showToast(`User ${field} updated successfully`, 'success');
    } catch (err) {
      showToast(err.response?.data?.message || `Failed to update ${field}`, 'error');
      // Revert select by re-fetching if failed
      fetchUsers();
    } finally {
      setActionLoading(null);
    }
  };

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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text-main">Manage Users</h1>
            <p className="text-text-muted mt-2">View, edit roles, suspend, or delete users.</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        <div className="bg-bg-surface border border-border-main rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-bg-base border-b border-border-main">
                  <th className="py-4 px-6 text-sm font-semibold text-text-muted">Name</th>
                  <th className="py-4 px-6 text-sm font-semibold text-text-muted">Email</th>
                  <th className="py-4 px-6 text-sm font-semibold text-text-muted">Role</th>
                  <th className="py-4 px-6 text-sm font-semibold text-text-muted">Status</th>
                  <th className="py-4 px-6 text-sm font-semibold text-text-muted text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-main">
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-text-muted">
                      No users found.
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user._id} className="hover:bg-bg-base/50 transition-colors">
                      <td className="py-4 px-6">
                        <p className="font-medium text-text-main">{user.full_name}</p>
                        <p className="text-xs text-text-muted mt-1">{user.mobile_number}</p>
                      </td>
                      <td className="py-4 px-6 text-sm text-text-main">
                        {user.email}
                      </td>
                      <td className="py-4 px-6">
                        <select
                          value={user.role || 'User'}
                          disabled={actionLoading === user._id}
                          onChange={(e) => handleQuickUpdate(user._id, 'role', e.target.value)}
                          className="bg-bg-base border border-border-main text-text-main text-sm rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary"
                        >
                          <option value="User">User</option>
                          <option value="Seller">Seller</option>
                          <option value="Admin">Admin</option>
                        </select>
                      </td>
                      <td className="py-4 px-6">
                        <select
                          value={user.isActive || 'Active'}
                          disabled={actionLoading === user._id}
                          onChange={(e) => handleQuickUpdate(user._id, 'isActive', e.target.value)}
                          className={`border text-sm rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary ${
                            user.isActive === 'InActive' 
                              ? 'bg-red-500/10 border-red-500/30 text-red-500' 
                              : 'bg-green-500/10 border-green-500/30 text-green-500'
                          }`}
                        >
                          <option value="Active">Active</option>
                          <option value="InActive">InActive</option>
                        </select>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleDelete(user._id)}
                          disabled={actionLoading === user._id}
                          className="text-red-500 hover:text-red-700 disabled:opacity-50 transition-colors font-medium text-sm bg-red-500/10 hover:bg-red-500/20 px-3 py-1.5 rounded-md"
                        >
                          {actionLoading === user._id ? 'Processing...' : 'Delete'}
                        </button>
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
