import axios from 'axios';
import React, { useState, useEffect } from 'react';
import Plot from '../components/ClusterPlot';


export default function ClusterVisualization() {
    const [points, setPoints] = useState([]);
    const [loading, setLoading] = useState(false);

    async function getCluster() {
        try {
            setLoading(true);
            const response = await axios.post(
                "http://localhost:5000/cluster",
                {},
                { headers: { "Content-Type": "application/json" } }
            );
            setPoints(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    const clusters = {};
    points.forEach((p) => {
        if (!clusters[p.cluster]) clusters[p.cluster] = [];
        clusters[p.cluster].push(p);
    });

    useEffect(() => {
        document.title = "Кластери 3D"
    }, []);

    return (
        <div className="page-container">
            <h1 className="title">Візуалізація Кластерів</h1>
            <p className="subtitle">Веб-інтерфейс для відображення результатів кластеризації даних</p>
            <button className="action-btn" onClick={getCluster} disabled={loading}>
                {loading ? "Завантаження..." : "Згенерувати кластери"}
            </button>
            <div className="plot-wrapper">
                <Plot clusters={clusters} />
            </div>
        </div>
    );
}