import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";

const Footer = () => {
  const { user } = useContext(AppContext);
  if (!user) return null;

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
                <span className="text-white font-black text-xl">Q</span>
              </div>
              <span className="text-xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">
                QUICKSHOP
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Your one-stop destination for premium products. We bring quality,
              style, and innovation right to your doorstep.
            </p>
            <div className="flex space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all cursor-pointer"
                >
                  <span className="text-xs font-bold">In</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">
              Shopping
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/products"
                  className="text-gray-500 hover:text-blue-600 text-sm transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-500 hover:text-blue-600 text-sm transition-colors"
                >
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-500 hover:text-blue-600 text-sm transition-colors"
                >
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-500 hover:text-blue-600 text-sm transition-colors"
                >
                  Discounts
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">
              Support
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/profile"
                  className="text-gray-500 hover:text-blue-600 text-sm transition-colors"
                >
                  Order Tracking
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-gray-500 hover:text-blue-600 text-sm transition-colors"
                >
                  Shipping Policy
                </Link>
              </li>
              <li>
                <button className="text-gray-500 hover:text-blue-600 text-sm transition-colors">
                  Help Center
                </button>
              </li>
              <li>
                <button className="text-gray-500 hover:text-blue-600 text-sm transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">
              Newsletter
            </h4>
            <p className="text-gray-500 text-sm mb-4">
              Subscribe to receive updates and special offers.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
              />
              <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-600 transition-all shadow-lg shadow-gray-200">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs font-medium">
            © 2025 QuickShop Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="text-xs text-gray-400 hover:text-gray-600 font-medium transition-colors">
              Privacy Policy
            </button>
            <button className="text-xs text-gray-400 hover:text-gray-600 font-medium transition-colors">
              Terms of Service
            </button>
            <button className="text-xs text-gray-400 hover:text-gray-600 font-medium transition-colors">
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
