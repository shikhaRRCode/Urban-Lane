import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct, uploadProductImage } from "../../services/productService";
import { useAuth } from "../../auth/AuthContext";

export default function CreateProduct() {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [formData, setFormData] = useState({
    product_code: "",
    product_name: "",
    product_brand_name: "",
    product_mrp: "",
    product_discount: "", // percentage
    product_quantity: "",
    product_description: "",
  });

  const [imageFile, setImageFile] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMsg("");

    try {
      let imageUrls = [];

      // Step 1: Upload Image if provided
      if (imageFile) {
        const imageFormData = new FormData();
        imageFormData.append("file", imageFile); // 'file' should match backend multer field name
        
        try {
            const uploadRes = await uploadProductImage(imageFormData);
            if (uploadRes.data.imageUrl) {
                imageUrls.push(uploadRes.data.imageUrl);
            }
        } catch(uploadErr) {
            console.error("Image upload failed", uploadErr);
            // We might choose to proceed without image or throw error
            // throw new Error("Image upload failed"); 
        }
      }

      // Step 2: Calculate discount price
      const mrp = Number(formData.product_mrp);
      const discount = Number(formData.product_discount) || 0;
      const discountPrice = mrp - (mrp * (discount / 100));

      // Step 3: Create Product
      const productPayload = {
        ...formData,
        product_mrp: mrp,
        product_discount: discount,
        product_discount_price: discountPrice,
        product_quantity: Number(formData.product_quantity),
        product_image: imageUrls,
        // Since we are seller, we might need to attach seller ID if backend requires it.
        // product_sellers: user._id (if we had it in token, otherwise backend protect middleware should handle it)
      };

      const res = await createProduct(productPayload);
      
      if (res.data.status_code === 200) {
        setSuccessMsg("Product created successfully!");
        setFormData({
            product_code: "",
            product_name: "",
            product_brand_name: "",
            product_mrp: "",
            product_discount: "",
            product_quantity: "",
            product_description: "",
        });
        setImageFile(null);
        // Reset file input via ref or just let state handle it
        document.getElementById("imageInput").value = "";
      } else {
          setError(res.data.message || "Failed to create product");
      }

    } catch (err) {
      setError(err.response?.data?.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-bg-base min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-text-main mb-8">Add New Product</h1>

        <div className="bg-bg-surface border border-border-main rounded-xl shadow-sm overflow-hidden p-8 transition-colors duration-300">
          
          {error && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-md mb-6">
              {error}
            </div>
          )}
          
          {successMsg && (
            <div className="bg-green-500/10 border border-green-500 text-green-500 px-4 py-3 rounded-md mb-6">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Grid for basic info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-text-muted mb-1">Product Code (Unique) *</label>
                <input
                  type="text"
                  name="product_code"
                  required
                  value={formData.product_code}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="e.g. LAP-001"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-muted mb-1">Product Name *</label>
                <input
                  type="text"
                  name="product_name"
                  required
                  value={formData.product_name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-muted mb-1">Brand Name</label>
                <input
                  type="text"
                  name="product_brand_name"
                  value={formData.product_brand_name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-muted mb-1">Stock Quantity *</label>
                <input
                  type="number"
                  name="product_quantity"
                  required
                  min="0"
                  value={formData.product_quantity}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-muted mb-1">MRP (₹) *</label>
                <input
                  type="number"
                  name="product_mrp"
                  required
                  min="0"
                  value={formData.product_mrp}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-muted mb-1">Discount (%)</label>
                <input
                  type="number"
                  name="product_discount"
                  min="0"
                  max="100"
                  value={formData.product_discount}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="0"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-text-muted mb-1">Description</label>
              <textarea
                name="product_description"
                rows="4"
                value={formData.product_description}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              ></textarea>
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-text-muted mb-1">Product Image</label>
              <input
                type="file"
                id="imageInput"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full px-4 py-2 border border-border-main rounded-md bg-bg-base text-text-main focus:outline-none transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:opacity-90"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white font-bold py-3 px-4 rounded-md hover:opacity-90 transition-opacity shadow-md disabled:opacity-50"
              >
                {loading ? "Adding Product..." : "Create Product"}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}
