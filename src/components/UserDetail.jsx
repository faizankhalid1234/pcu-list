import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [message, setMessage] = useState("");

  const fallbackImage = "https://dummyimage.com/100x100/cccccc/000000&text=No+Image";

  useEffect(() => {
    fetch(`https://api.escuelajs.co/api/v1/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch user");
        return res.json();
      })
      .then((data) => {
        setUser({
          id: data.id,
          name: { firstname: data.name, lastname: "" },
          email: data.email,
          avatar: data.avatar || fallbackImage,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p style={{ padding: "20px" }}>⏳ Loading user...</p>;
  if (error) return (
    <div style={{ padding: "20px" }}>
      <Link to="/users">← Back to Users</Link>
      <p style={{ color: "red" }}>❌ {error}</p>
    </div>
  );
  if (!user) return <p>User not found</p>;

  const images = [user.avatar, user.avatar, user.avatar];

  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  const handleAction = () => {
    setMessage(`✅ Action performed for: ${user.name.firstname}`);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div style={{ padding: "20px", textAlign: "left" }}>
      <Link to="/users">← Back to Users</Link>
      <h2>{user.name.firstname}</h2>

      {/* Image Slider */}
      <div style={{ position: "relative", display: "inline-block", overflow: "hidden", width: "300px", marginBottom: "15px" }}>
        <img src={images[currentIndex]} alt={user.name.firstname} width="300" style={{ borderRadius: "8px", transition: "opacity 0.5s" }} />

        <button onClick={prevImage} style={{ position: "absolute", top: "50%", left: "10px", transform: "translateY(-50%)", fontSize: "24px", cursor: "pointer", background: "rgba(0,0,0,0.5)", color: "white", border: "none", borderRadius: "50%", width: "35px", height: "35px" }}>◀</button>

        <button onClick={nextImage} style={{ position: "absolute", top: "50%", right: "10px", transform: "translateY(-50%)", fontSize: "24px", cursor: "pointer", background: "rgba(0,0,0,0.5)", color: "white", border: "none", borderRadius: "50%", width: "35px", height: "35px" }}>▶</button>
      </div>

      <p><b>Email:</b> {user.email}</p>

      <button onClick={handleAction} style={{ marginTop: "15px", padding: "10px 20px", fontSize: "16px", fontWeight: "bold", background: "green", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}>
        🛒 Take Action
      </button>

      {message && <p style={{ marginTop: "10px", color: "green", fontWeight: "bold" }}>{message}</p>}
    </div>
  );
}
