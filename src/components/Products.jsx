import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ padding: "20px" }}>⏳ Loading products...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {products.map((p) => (
          <Link
            key={p.id}
            to={`/products/${p.id}`}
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
              src={p.image}
              alt={p.title}
              width="150"
              height="150"
              style={{ objectFit: "contain" }}
            />
            <h4>{p.title.slice(0, 20)}...</h4>
            <p>💲{p.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
