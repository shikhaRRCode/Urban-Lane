import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-bg-surface text-text-muted py-8 border-t border-border-main mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div>
            <h3 className="text-text-main text-lg font-bold mb-4">CT-Cart</h3>
            <p className="text-sm">
              Your one-stop shop for everything. High quality products with fast delivery.
            </p>
          </div>

          <div>
            <h4 className="text-text-main font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-primary transition-colors">Products</Link></li>
              <li><Link to="/cart" className="hover:text-primary transition-colors">Cart</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-text-main font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">Return Policy</Link></li>
              <li><Link to="#" className="hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-text-main font-semibold mb-4">Subscribe</h4>
            <div className="flex shadow-sm">
              <input 
                type="email" 
                placeholder="Enter email" 
                className="bg-bg-base px-3 py-2 w-full rounded-l-md focus:outline-none focus:border-primary border border-border-main text-sm text-text-main transition-colors duration-300"
              />
              <button className="bg-primary text-white px-3 py-2 rounded-r-md hover:opacity-90 transition-opacity">
                Go
              </button>
            </div>
          </div>

        </div>
        <div className="border-t border-border-main mt-8 pt-6 text-center text-sm">
          &copy; {new Date().getFullYear()} CT-Cart. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
