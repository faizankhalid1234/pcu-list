import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function CategoryDetail() {
  const { name } = useParams(); // URL se category name (id ki jagah name use karein)
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // ✅ API se category ke products fetch karo
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/category/${name}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch category products");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [name]);

  if (loading) return <p style={{ padding: "20px" }}>⏳ Loading category products...</p>;
  if (error) return <p style={{ color: "red" }}>❌ {error}</p>;
  if (!products.length) return <p>No products found in this category.</p>;

  // ✅ Buy Now button handler
  const handleBuyNow = (title) => {
    setMessage(`✅ Order placed for: ${title}`);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/categories">← Back to Categories</Link>
      <h2 style={{ marginBottom: "20px", textTransform: "capitalize" }}>
        {name}
      </h2>

      {/* Category Products Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              width: "250px",
              backgroundColor: "#fff",
              textAlign: "center",
            }}
          >
            <img
              src={p.image}
              alt={p.title}
              width="200"
              height="200"
              style={{ objectFit: "contain" }}
            />
            <h4>{p.title.slice(0, 25)}...</h4>
            <p><b>💲{p.price}</b></p>
            <p style={{ fontSize: "14px", color: "#555" }}>
              {p.description.slice(0, 60)}...
            </p>

            {/* ✅ Buy Now button */}
            <button
              onClick={() => handleBuyNow(p.title)}
              style={{
                marginTop: "10px",
                padding: "8px 16px",
                fontSize: "14px",
                fontWeight: "bold",
                background: "green",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              🛒 Buy Now
            </button>
          </div>
        ))}
      </div>

      {/* ✅ Success message */}
      {message && (
        <p style={{ marginTop: "20px", color: "green", fontWeight: "bold" }}>
          {message}
        </p>
      )}
    </div>
  );
}
