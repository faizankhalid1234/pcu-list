import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "20px", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>Welcome to My Shop 🛒</h1>
      <nav style={{ display: "flex", justifyContent: "center", gap: "30px", marginBottom: "2rem" }}>
        <Link to="/products">Products</Link>
      
        <Link to="/categories">Categories</Link>
        <Link to="/users">Users</Link>
      </nav>
    </div>
  );
}
