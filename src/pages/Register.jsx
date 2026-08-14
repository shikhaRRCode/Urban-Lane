import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createUser } from "../services/userService";
import { useToast } from "../context/ToastContext";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    mobile_number: "",
    password: "",
    aadhar_number: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { showToast } = useToast();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      // Backend expects mobile and aadhar as Numbers
      const payload = {
        ...form,
        mobile_number: Number(form.mobile_number),
        aadhar_number: Number(form.aadhar_number),
      };

      const res = await createUser(payload);
      
      if (res.data.status_code === 200 || res.data.message === "User created successfully") {
        showToast("Registration Successful! Please login.", 'success');
        navigate("/login");
      } else {
        setError(res.data.message || "Registration failed");
      }
    } catch (err) {
      setError("An error occurred during registration. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-bg-base py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-md w-full space-y-8 bg-bg-surface p-8 rounded-lg shadow-xl border border-border-main transition-colors duration-300">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-text-main">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-text-muted">
            Or{" "}
            <Link to="/login" className="font-medium text-primary hover:opacity-80 transition-opacity">
              login to your existing account
            </Link>
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-900 border border-red-500 text-red-100 px-4 py-3 rounded-md text-sm text-center">
              {error}
            </div>
          )}
          
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-main mb-1">Full Name</label>
              <input
                name="full_name"
                type="text"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-border-main bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-colors"
                placeholder="John Doe"
                value={form.full_name}
                onChange={handleChange}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-main mb-1">Email address</label>
              <input
                name="email"
                type="email"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-border-main bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-colors"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-main mb-1">Mobile Number</label>
              <input
                name="mobile_number"
                type="number"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-border-main bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-colors"
                placeholder="9876543210"
                value={form.mobile_number}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-main mb-1">Aadhar Number</label>
              <input
                name="aadhar_number"
                type="number"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-border-main bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-colors"
                placeholder="1234 5678 9012"
                value={form.aadhar_number}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-main mb-1">Password</label>
              <input
                name="password"
                type="password"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-border-main bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-colors"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 transition-all"
            >
              {loading ? "Registering..." : "Sign Up"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
