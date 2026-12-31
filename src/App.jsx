import { useState } from "react";
import axios from "axios";

function App() {

  const [size, setSize] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setResult(null);
    setError("");

    if (!size || Number(size) <= 0) {
      setError("Please enter a valid house size.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        {
          size: Number(size)
        }
      );

      setResult(response.data);

    } catch (err) {
      setError(
        err.response?.data?.detail || "Unable to predict house price."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>House Price Prediction</h1>

      <form onSubmit={handleSubmit}>
        <label>House Size (Square Feet)</label>

        <input
          type="number"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          placeholder="Enter house size"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Predicting..." : "Predict Price"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {result && (
        <div>
          <h2>Prediction Result</h2>
          <p>House Size: {result.house_size} sq ft</p>
          <h2>
            Predicted Price: ₹{result.predicted_price_lakhs} Lakhs
          </h2>
        </div>
      )}
    </div>
  );
}

export default App;