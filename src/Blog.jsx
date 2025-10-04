import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Blog() {
  const [latestBlogs, setLatestBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Fetch blogs from backend
  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/blogs");
      setLatestBlogs(res.data || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search) return;

    setLoading(true);
    try {
      const url = `https://newsapi.org/v2/everything?q=${search}&language=en&pageSize=5&apiKey=169131b3a5eb4224913e90549df647e5`;
      const res = await fetch(url);
      const data = await res.json();

      // Send to backend to store
      await axios.post("http://localhost:5000/blogs", {
        blogs: data.articles || []
      });

      fetchBlogs(); // refresh from MongoDB
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="text-white min-h-screen px-8 py-10">
      {/* Search Input */}
      <form onSubmit={handleSearch} className="mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-white w-full border border-gray-200 rounded-md hover:bg-black px-2 py-3"
          placeholder="Search..."
        />
      </form>

      {/* Latest Blogs */}
      <h2 className="text-3xl font-bold mb-4 text-center">Latest Blogs</h2>
      <main className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <div className="col-span-3 text-center">Loading...</div>
        ) : latestBlogs.length === 0 ? (
          <div className="col-span-3 text-center">No blogs found.</div>
        ) : (
          latestBlogs.map((article, idx) => (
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
          ))
        )}
      </main>
    </div>
  );
}
