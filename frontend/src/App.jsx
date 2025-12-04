import "./App.css";
import Home from "./pages/Home"
import { Routes, Route, Navigate } from "react-router";

import "./styles/style.css";

export default function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="home" element={<Home />} />
        <Route path="*" element={<Navigate to="home/" replace />} />
      </Routes>
    </div>
  );
}