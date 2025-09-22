import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fallbackImage = "https://dummyimage.com/100x100/cccccc/000000&text=No+Image";

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/users")
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("Invalid API response");
        const formatted = data.map((u) => ({
          id: u.id,
          name: { firstname: u.name, lastname: "" },
          email: u.email,
          avatar: u.avatar || fallbackImage,
        }));
        setUsers(formatted);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setError("Failed to load users");
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>⏳ Loading users...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>❌ {error}</p>;

  return (
    <div style={{ padding: "20px", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>Users</h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {users.map((u) => (
          <Link key={u.id} to={`/users/${u.id}`} style={{ textDecoration: "none", color: "black" }}>
            <div
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                width: "200px",
                backgroundColor: "#fff",
                textAlign: "center",
              }}
            >
              <img
                src={u.avatar}
                alt={u.name.firstname}
                width="100"
                height="100"
                style={{ borderRadius: "50%" }}
              />
              <h3>{u.name.firstname}</h3>
              <p>{u.email}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
