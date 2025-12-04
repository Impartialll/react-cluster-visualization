from flask import Flask, request, jsonify
from sklearn.datasets import make_blobs
from flask_cors import CORS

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

if __name__ == "__main__":
    app.run(debug=True)
