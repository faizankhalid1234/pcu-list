import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./components/Home.jsx";
import Products from "./components/Products.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import Categories from "./components/Categories.jsx";
import CategoryDetail from "./components/CategoryDetail.jsx";
import Users from "./components/Users.jsx";
import UserDetail from "./components/UserDetail.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/categories/:id" element={<CategoryDetail />} />
      <Route path="/users" element={<Users />} />
      <Route path="/users/:id" element={<UserDetail />} />
    </Routes>
  );
}
