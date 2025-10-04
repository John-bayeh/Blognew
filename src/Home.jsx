import React from "react";
import { Link } from "react-router-dom";
import "./index.css";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-transparent text-white">
      {/* Glowing background effect */}
      <div className="bg-glow"></div>
      <main className="flex flex-col items-center justify-center gap-0.5 h-[80vh]">
        <h1 className="text-5xl font-extrabold mb-4">
          Welcome to My Modern Blog
        </h1>
        <p className="text-xl mb-12 max-w-xl">
          Dive into web development, design, and tech trends. Crafted for your portfolio and resume.
        </p>
        <div className="flex gap-6">
          {/* Connect → Contact Page */}
          <Link
            to="/contact"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg hover:scale-105 transition"
          >
            Connect
          </Link>

          {/* Discover More → DiscoverMore Page */}
          <Link
            to="/discovermore"
            className="px-6 py-3 rounded-lg border border-white hover:bg-white hover:text-black transition"
          >
            Discover More
          </Link>
        </div>
      </main>
    </div>
  );
}
