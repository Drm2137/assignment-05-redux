// src/App.js
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Todo from "./components/Todo";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/shopping" replace />} />
        <Route path="/shopping" element={<Cart />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </>
  );
}
