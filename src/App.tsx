import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Calculator from "./components/Calculator";
import PaginatorDemo from "./pages/PaginatorDemo";
import "./styles.css";

export default function App() {
  return (
    <div className="container">
      <h1>Calculater</h1>
      <nav>
        <Link className="btn ghost" to="/">Calculator</Link>
        <Link className="btn ghost" to="/paginator">Paginator</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Calculator />} />
        <Route path="/paginator" element={<PaginatorDemo />} />
      </Routes>
    </div>
  );
}
