import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { updateUser } from "../services/userService";

export default function Profile() {
  const { user, logout, refreshProfile } = useAuth();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    full_name: "",
    mobile_number: "",
    aadhar_number: "",
    address: {
      address_line1: "",
      address_line2: "",
      area: "",
      city: "",
      state: "",
      pincode: "",
      nation: "Bharat"
    }
  });

  // Populate form data when entering edit mode
  useEffect(() => {
    if (user && isEditing) {
      setFormData({
        full_name: user.full_name || "",
        mobile_number: user.mobile_number || "",
        aadhar_number: user.aadhar_number || "",
        address: {
          address_line1: user.address?.address_line1 || "",
          address_line2: user.address?.address_line2 || "",
          area: user.address?.area || "",
          city: user.address?.city || "",
          state: user.address?.state || "",
          pincode: user.address?.pincode || "",
          nation: user.address?.nation || "Bharat"
        }
      });
      setError(null);
    }
  }, [user, isEditing]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("address.")) {
      const addressField = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [addressField]: value
        }
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);

    try {
      await updateUser(user._id, formData);
      await refreshProfile();
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  // If user is somehow not loaded, show loading state
  if (!user) {
    return (
      <div className="min-h-screen bg-bg-base flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-text-main">My Profile</h1>
          <Link to="/" className="text-primary font-medium hover:underline flex items-center gap-1">
            <span>&larr;</span> Back to Home
          </Link>
        </div>

        <div className="bg-bg-surface border border-border-main rounded-xl shadow-sm overflow-hidden transition-colors duration-300">
          
          {/* Header section */}
          <div className="bg-primary px-8 py-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-4xl font-bold backdrop-blur-sm border-2 border-white/50 shadow-inner">
                {user.full_name ? user.full_name.charAt(0).toUpperCase() : "U"}
                </div>
                <div className="text-center md:text-left">
                <h2 className="text-3xl font-extrabold">{user.full_name || "Awesome User"}</h2>
                <p className="text-white/80 mt-1 font-medium tracking-wide">
                    Role: <span className="uppercase text-white border border-white/40 px-2 py-0.5 rounded-md text-xs ml-1 bg-white/10">{user.role}</span>
                </p>
                </div>
            </div>
            {!isEditing && (
                <button 
                    onClick={() => setIsEditing(true)}
                    className="bg-white text-primary font-bold py-2 px-6 rounded-md shadow-md hover:bg-gray-100 transition-colors"
                >
                    Edit Profile
                </button>
            )}
          </div>

          {/* Details section */}
          <div className="p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
                {error}
              </div>
            )}

            {!isEditing ? (
                // Read-Only View
                <>
                    <h3 className="text-xl font-bold text-text-main mb-6 border-b border-border-main pb-2">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">Email Address</label>
                            <div className="text-lg text-text-main font-medium bg-bg-base px-4 py-2 rounded-md border border-border-main break-words">
                            {user.email}
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">Mobile Number</label>
                            <div className="text-lg text-text-main font-medium bg-bg-base px-4 py-2 rounded-md border border-border-main">
                            {user.mobile_number || "Not provided"}
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">Aadhar Number</label>
                            <div className="text-lg text-text-main font-medium bg-bg-base px-4 py-2 rounded-md border border-border-main flex items-center justify-between">
                                {user.aadhar_number ? `XXXX-XXXX-${String(user.aadhar_number).slice(-4)}` : "Not provided"}
                                {user.aadhar_kyc_status && <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-bold ml-2">Verified</span>}
                            </div>
                        </div>
                    </div>

                    <h3 className="text-xl font-bold text-text-main mb-6 border-b border-border-main pb-2">Address</h3>
                    <div className="bg-bg-base p-6 rounded-md border border-border-main mb-10">
                        {user.address?.address_line1 ? (
                            <div className="text-text-main space-y-1">
                                <p className="font-medium">{user.full_name}</p>
                                <p>{user.address.address_line1}</p>
                                {user.address.address_line2 && <p>{user.address.address_line2}</p>}
                                {user.address.area && <p>{user.address.area}</p>}
                                <p>{user.address.city}, {user.address.state} {user.address.pincode}</p>
                                <p className="font-medium mt-2">{user.address.nation}</p>
                            </div>
                        ) : (
                            <p className="text-text-muted italic">No address provided. Click 'Edit Profile' to add one.</p>
                        )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 border-t border-border-main pt-6">
                        <button 
                            onClick={handleLogout}
                            className="bg-red-500/10 border border-red-500/30 text-red-500 font-bold py-3 px-6 rounded-md hover:bg-red-500 hover:text-white transition-colors"
                        >
                            Logout out of your account
                        </button>
                    </div>
                </>
            ) : (
                // Edit Form View
                <form onSubmit={handleSubmit}>
                    <div className="flex justify-between items-center mb-6 border-b border-border-main pb-2">
                        <h3 className="text-xl font-bold text-text-main">Edit Personal Information</h3>
                        <div className="text-sm text-text-muted">
                            <span className="text-primary font-bold">*</span> Email cannot be changed
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">Email Address (Read Only)</label>
                            <input 
                                type="email" 
                                value={user.email} 
                                disabled 
                                className="w-full bg-bg-base text-text-muted px-4 py-2 rounded-md border border-border-main cursor-not-allowed opacity-70"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">Full Name</label>
                            <input 
                                type="text" 
                                name="full_name"
                                value={formData.full_name}
                                onChange={handleInputChange}
                                className="w-full bg-bg-base text-text-main px-4 py-2 rounded-md border border-border-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                placeholder="Enter your full name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">Mobile Number</label>
                            <input 
                                type="text" 
                                name="mobile_number"
                                value={formData.mobile_number}
                                onChange={handleInputChange}
                                className="w-full bg-bg-base text-text-main px-4 py-2 rounded-md border border-border-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                placeholder="10-digit mobile number"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">Aadhar Number</label>
                            <input 
                                type="text" 
                                name="aadhar_number"
                                value={formData.aadhar_number}
                                onChange={handleInputChange}
                                disabled={user.aadhar_kyc_status}
                                className={`w-full bg-bg-base px-4 py-2 rounded-md border border-border-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary ${user.aadhar_kyc_status ? 'text-text-muted cursor-not-allowed opacity-70' : 'text-text-main'}`}
                                placeholder="12-digit Aadhar number"
                            />
                            {user.aadhar_kyc_status && <p className="text-xs text-green-600 mt-1">Verified Aadhar cannot be changed.</p>}
                        </div>
                    </div>

                    <h3 className="text-xl font-bold text-text-main mb-6 border-b border-border-main pb-2">Edit Address</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-text-muted mb-1">Address Line 1</label>
                            <input 
                                type="text" 
                                name="address.address_line1"
                                value={formData.address.address_line1}
                                onChange={handleInputChange}
                                className="w-full bg-bg-base text-text-main px-4 py-2 rounded-md border border-border-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                placeholder="House/Flat No., Building Name"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-text-muted mb-1">Address Line 2 (Optional)</label>
                            <input 
                                type="text" 
                                name="address.address_line2"
                                value={formData.address.address_line2}
                                onChange={handleInputChange}
                                className="w-full bg-bg-base text-text-main px-4 py-2 rounded-md border border-border-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                placeholder="Street, Sector"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">Area / Landmark</label>
                            <input 
                                type="text" 
                                name="address.area"
                                value={formData.address.area}
                                onChange={handleInputChange}
                                className="w-full bg-bg-base text-text-main px-4 py-2 rounded-md border border-border-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                placeholder="Near..."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">City</label>
                            <input 
                                type="text" 
                                name="address.city"
                                value={formData.address.city}
                                onChange={handleInputChange}
                                className="w-full bg-bg-base text-text-main px-4 py-2 rounded-md border border-border-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                placeholder="City"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">State</label>
                            <input 
                                type="text" 
                                name="address.state"
                                value={formData.address.state}
                                onChange={handleInputChange}
                                className="w-full bg-bg-base text-text-main px-4 py-2 rounded-md border border-border-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                placeholder="State"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-text-muted mb-1">Pincode</label>
                            <input 
                                type="text" 
                                name="address.pincode"
                                value={formData.address.pincode}
                                onChange={handleInputChange}
                                className="w-full bg-bg-base text-text-main px-4 py-2 rounded-md border border-border-main focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                placeholder="6-digit Pincode"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-end gap-4 border-t border-border-main pt-6">
                        <button 
                            type="button"
                            onClick={() => setIsEditing(false)}
                            className="px-6 py-2 rounded-md font-bold border border-border-main text-text-main hover:bg-bg-base transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            disabled={isSaving}
                            className={`px-8 py-2 rounded-md font-bold text-white transition-colors ${isSaving ? 'bg-primary/70 cursor-wait' : 'bg-primary hover:opacity-90 shadow-md'}`}
                        >
                            {isSaving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            )}

          </div>
          
        </div>
      </div>
    </div>
  );
}
