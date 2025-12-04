import { default as ReactPlot } from 'react-plotly.js';

export default function Plot({ clusters }) {
    const colors = ['magenta', 'green', 'purple', 'cyan', 'blue'];

    const data = Object.keys(clusters).map((clusterId, index) => ({
        x: clusters[clusterId].map((p) => p.x),
        y: clusters[clusterId].map((p) => p.y),
        z: clusters[clusterId].map((p) => p.z),
        mode: 'markers',
        type: 'scatter3d',
        marker: {
            size: 4,
            color: colors[index % colors.length],
            opacity: 0.85,
        },
        name: `Cluster ${clusterId}`,
    }));

    return (
        <div className="plot-container">
            <ReactPlot
                data={data}
                layout={{
                    scene: {
                        xaxis: { title: 'X Axis', backgroundcolor: '#111', gridcolor: '#333', gridwidth: 6 },
                        yaxis: { title: 'Y Axis', backgroundcolor: '#111', gridcolor: '#333', gridwidth: 6 },
                        zaxis: { title: 'Z Axis', backgroundcolor: '#111', gridcolor: '#333', gridwidth: 6 },
                    },
                    paper_bgcolor: '#1e1e1e',
                    plot_bgcolor: '#1e1e1e',
                    font: { color: 'white' },
                    autosize: true,
                    margin: { t: 40, l: 0, r: 0, b: 0 },
                }}
                style={{ width: '100%', height: '100%' }}
                useResizeHandler={true}
                config={{
                    responsive: true,
                    scrollZoom: true,
                    displaylogo: false,
                }}
            />
        </div>
    );
}
