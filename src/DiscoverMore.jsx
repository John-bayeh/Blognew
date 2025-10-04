import React, { useState, useEffect } from "react";
import axios from "axios";

export default function DiscoverMore() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const fetchMoreBlogs = async () => {
    setLoading(true);
    try {
      const url = `https://newsapi.org/v2/everything?q=technology&language=en&pageSize=6&page=${page}&apiKey=169131b3a5eb4224913e90549df647e5`;

      const res = await axios.get(url);
      const newBlogs = res.data.articles || [];

      setBlogs((prev) => [...prev, ...newBlogs]);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching blogs:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMoreBlogs();
  }, [page]);

  return (
    <div className="text-white min-h-screen px-8 py-10">
      <h2 className="text-3xl font-bold mb-4 text-center">Discover More Blogs</h2>
      <main className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((article, idx) => (
          <div
            key={idx}
            className="bg-gray-900 rounded-lg p-6 shadow-lg flex flex-col items-center"
          >
            {article.urlToImage && (
              <img
                src={article.urlToImage}
                alt={article.title}
                className="w-64 h-40 object-cover rounded mb-4"
              />
            )}
            <div className="font-bold text-lg mb-2 text-center">
              {article.title}
            </div>
            <div className="text-gray-400 text-center mb-2">
              {article.description}
            </div>
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 underline"
            >
              Read More
            </a>
          </div>
        ))}
      </main>

      {/* Load More button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:scale-105 transition"
        >
          {loading ? "Loading..." : "Load More"}
        </button>
      </div>
    </div>
  );
}
