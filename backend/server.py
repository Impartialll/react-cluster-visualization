from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.datasets import make_blobs
from sklearn.svm import SVC
import numpy as np

app = Flask(__name__)
CORS(app)

@app.route("/cluster", methods=["POST"])
def cluster():
    data = request.json

    n_samples = data.get("n_samples", 300)
    centers = data.get("centers", 6)
    n_features = data.get("n_features", 3)

    X, y = make_blobs(n_samples=n_samples, centers=centers, n_features=n_features)

    response = []
    for i in range(len(X)):
        response.append({
            "x": float(X[i][0]),
            "y": float(X[i][1]),
            "z": float(X[i][2]),
            "cluster": int(y[i])
        })

    return jsonify(response)


@app.route("/decision-boundary", methods=["POST"])
def decision_boundary():
    data = request.json

    n_samples = data.get("n_samples", 300)

    X, y = make_blobs(n_samples=n_samples, centers=2, n_features=3, cluster_std=2.0)

    model = SVC(kernel="rbf", gamma='scale')
    model.fit(X, y)

    xx, yy = np.meshgrid(
        np.linspace(X[:, 0].min() - 2, X[:, 0].max() + 2, 30),
        np.linspace(X[:, 1].min() - 2, X[:, 1].max() + 2, 30)
    )

    zz = np.zeros_like(xx)
    for i in range(xx.shape[0]):
        for j in range(xx.shape[1]):
            point = np.array([[xx[i, j], yy[i, j], 0]])
            zz[i, j] = -model.decision_function(point) / model.coef_[0][2] if hasattr(model, "coef_") else 0

    points = [
        {"x": float(X[i][0]), "y": float(X[i][1]), "z": float(X[i][2]), "label": int(y[i])}
        for i in range(len(X))
    ]

    surface = {
        "x": xx.tolist(),
        "y": yy.tolist(),
        "z": zz.tolist()
    }

    return jsonify({"points": points, "surface": surface})


if __name__ == "__main__":
    app.run(debug=True)
