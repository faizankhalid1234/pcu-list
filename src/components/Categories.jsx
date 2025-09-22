import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Safe fallback image
  const fallbackImage =
    "https://dummyimage.com/200x150/cccccc/000000&text=No+Image";

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/categories")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching categories:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ padding: "20px" }}>⏳ Loading categories...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Categories</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/categories/${c.id}`}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              width: "200px",
              textAlign: "center",
              backgroundColor: "#fff",
              textDecoration: "none",
              color: "black",
            }}
          >
            <img
              src={c.image || fallbackImage}
              alt={c.name}
              width="150"
              height="150"
              style={{ objectFit: "cover" }}
              onError={(e) => (e.target.src = fallbackImage)}
            />
            <h4>{c.name}</h4>
            <p style={{ fontSize: "14px", color: "#555" }}>
              {c.description || "No description available"}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
