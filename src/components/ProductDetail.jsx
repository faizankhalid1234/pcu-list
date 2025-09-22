import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [message, setMessage] = useState("");

  // ✅ Product fetch API
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch product");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p style={{ padding: "20px" }}>⏳ Loading product...</p>;
  if (error) return <p style={{ color: "red" }}>❌ {error}</p>;
  if (!product) return <p>Product not found</p>;

  // Fakestore API ke paas ek hi image hoti hai → 3 copies bana lo slider ke liye
  const images = [product.image, product.image, product.image];

  // Slider ke arrows
  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };
  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // ✅ Buy Now button
  const handleBuyNow = () => {
    setMessage(`✅ Order placed for: ${product.title}`);
    setTimeout(() => setMessage(""), 3000); 
  };

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/products">← Back to Products</Link>
      <h2>{product.title}</h2>

      {/* Slider */}
      <div
        style={{
          position: "relative",
          display: "inline-block",
          width: "300px",
          height: "300px",
        }}
      >
        <img
          src={images[currentIndex]}
          alt={product.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            borderRadius: "8px",
          }}
        />

        {/* Left Arrow */}
        <button
          onClick={prevImage}
          style={{
            position: "absolute",
            top: "50%",
            left: "10px",
            transform: "translateY(-50%)",
            fontSize: "20px",
            background: "rgba(0,0,0,0.6)",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "35px",
            height: "35px",
            cursor: "pointer",
          }}
        >
          ◀
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextImage}
          style={{
            position: "absolute",
            top: "50%",
            right: "10px",
            transform: "translateY(-50%)",
            fontSize: "20px",
            background: "rgba(0,0,0,0.6)",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "35px",
            height: "35px",
            cursor: "pointer",
          }}
        >
          ▶
        </button>
      </div>

      <p><b>Price:</b> ${product.price}</p>
      <p>{product.description}</p>

      {/* ✅ Buy Now button */}
      <button
        onClick={handleBuyNow}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          fontSize: "16px",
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

      {/* ✅ Success message */}
      {message && (
        <p style={{ marginTop: "10px", color: "green", fontWeight: "bold" }}>
          {message}
        </p>
      )}
    </div>
  );
}
