import { default as ReactPlot } from "react-plotly.js";

export default function BoundaryPlot({ points, surface }) {
    const pointTrace = {
        x: points.map(p => p.x),
        y: points.map(p => p.y),
        z: points.map(p => p.z),
        mode: "markers",
        type: "scatter3d",
        marker: {
            size: 4,
            color: points.map(p => p.label),
            opacity: 0.9,
        },
        name: "Points",
    };

    const surfaceTrace = {
        x: surface.x,
        y: surface.y,
        z: surface.z,
        type: "surface",
        opacity: 0.5,
        showscale: false,
        name: "Decision Boundary",
    };

    return (
        <div className="plot-container">
            <ReactPlot
                data={[pointTrace, surfaceTrace]}
                layout={{
                    scene: {
                        xaxis: { title: "X Axis" },
                        yaxis: { title: "Y Axis" },
                        zaxis: { title: "Z Axis" },
                    },
                    paper_bgcolor: "#1e1e1e",
                    plot_bgcolor: "#1e1e1e",
                    font: { color: "white" },
                    autosize: true,
                    margin: { t: 40, l: 0, r: 0, b: 0 },
                }}
                style={{ width: "100%", height: "100%" }}
                useResizeHandler
                config={{
                    responsive: true,
                    scrollZoom: true,
                    displaylogo: false,
                }}
            />
        </div>
    );
}
