
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function calculateBMI(e) {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (
      height.trim() === "" ||
      weight.trim() === "" ||
      !Number.isFinite(h) ||
      !Number.isFinite(w) ||
      h <= 0 ||
      w <= 0
    ) {
      setError("Please enter valid height and weight");
      return;
    }

    navigate(`/result?height=${h}&weight=${w}`);
  }

  return (
    <div className="container">
      <h1>BMI Calculator</h1>

      <form onSubmit={calculateBMI}>
        <label>Height (cm)</label>

        <input
          type="number"
          placeholder="Enter height in cm"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <label>Weight (kg)</label>

        <input
          type="number"
          placeholder="Enter weight in kg"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">
          Calculate BMI
        </button>
      </form>

      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default BMI;
