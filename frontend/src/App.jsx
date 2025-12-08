import "./App.css";
import Home from "./pages/Home"
import { Routes, Route, Navigate } from "react-router";

import ClusterVisualization from "./pages/ClusterVisualization";
import DecisionBoundary from "./pages/DecisionBoundary";
import Navigation from "./components/Navigation";
import "./styles/style.css";

export default function App() {
  return (
    <div className="app-container">
      <Navigation />
      <Routes>
        <Route path="home" element={<Home />} />
        <Route path="cluster-visualization" element={<ClusterVisualization />} />
        <Route path="desicion-boundary" element={<DecisionBoundary />} />
        <Route path="*" element={<Navigate to="home/" replace />} />
      </Routes>
    </div>
  );
}