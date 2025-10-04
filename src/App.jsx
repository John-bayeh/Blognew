import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./Login";
import Home from "./Home";
import Blog from "./Blog";
import Contact from "./Contact";
import DiscoverMore from "./DiscoverMore";
import "./index.css";

export default function App() {
  return (
    <div className="relative min-h-screen bg-transparent text-white">
      {/* Glowing background effect */}
      <div className="bg-glow"></div>

      {/* Navbar */}
      <header className="py-4 flex justify-between items-center px-8 bg-opacity-70 backdrop-blur-md sticky top-0 z-10">
        <div className="font-bold text-xl">Blog</div>
        <nav>
          <ol className="flex flex-row gap-6 font-sans text-lg">
            <li>
              <Link to="/" className="hover:text-gray-400 cursor-pointer">
                Home
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-gray-400 cursor-pointer">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gray-400 cursor-pointer">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-gray-400 cursor-pointer">
                Login
              </Link>
            </li>
          </ol>
        </nav>
      </header>

      {/* Routing */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/discovermore" element={<DiscoverMore />} />
      </Routes>

      {/* Footer */}
      <footer className="absolute bottom-0 w-full py-6 text-center text-gray-400">
        © 2025 BlogName | Built with React & Tailwind
      </footer>
    </div>
  );
}
