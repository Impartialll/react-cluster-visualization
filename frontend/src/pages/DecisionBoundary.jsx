import React, { useState, useEffect } from "react";
import axios from "axios";
import BoundaryPlot from "../components/BoundaryPlot";

export default function DecisionBoundary() {
    const [points, setPoints] = useState([]);
    const [surface, setSurface] = useState([]);
    const [loading, setLoading] = useState(false);

    async function loadData() {
        try {
            setLoading(true);
            const res = await axios.post(
                "http://localhost:5000/decision-boundary",
                { n_samples: 300 },
                { headers: { "Content-Type": "application/json" } }
            );

            setPoints(res.data.points);
            setSurface(res.data.surface);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        document.title = "Границя класів"
    }, []);

    return (
        <div className="page-container">
            <h1 className="title">Границя класів 3D</h1>
            <p className="subtitle">
                Візуалізація поверхні, яка розділяє два класи у просторі ознак.
            </p>

            <button className="action-btn" onClick={loadData} disabled={loading}>
                {loading ? "Завантаження..." : "Завантажити дані"}
            </button>

            <div className="plot-wrapper">
                <BoundaryPlot points={points} surface={surface} />
            </div>
        </div>
    );
}
