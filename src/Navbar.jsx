import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold">MyApp</div>
        <div className="space-x-6">
          <Link to="/home" className="hover:text-purple-400 transition-colors">
            Home
          </Link>
          <Link to="/blog" className="hover:text-purple-400 transition-colors">
            Blog
          </Link>
          <Link to="/contact" className="hover:text-purple-400 transition-colors">
            Contact
          </Link>
          <Link to="/login" className="hover:text-purple-400 transition-colors">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
