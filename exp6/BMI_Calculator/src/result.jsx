
import React from "react";
import { Link, useLocation } from "react-router-dom";

function Result() {
  const location = useLocation();

  const params = new URLSearchParams(location.search);

  const height = Number(params.get("height"));
  const weight = Number(params.get("weight"));

  if (
    !params.has("height") ||
    !params.has("weight") ||
    !Number.isFinite(height) ||
    !Number.isFinite(weight) ||
    height <= 0 ||
    weight <= 0
  ) {
    return (
      <div className="container">
        <h2>Invalid Input</h2>

        <Link to="/bmi">
          <button>Go Back</button>
        </Link>
      </div>
    );
  }

  // Convert cm to meters
  const heightInMeters = height / 100;

  // Calculate BMI
  const bmi =
    weight / (heightInMeters * heightInMeters);

  // Find BMI category
  let category;

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal Weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  return (
    <div className="container">
      <h1>BMI Result</h1>

      <h2>Your BMI: {bmi.toFixed(2)}</h2>

      <h3>Category: {category}</h3>

      <Link to="/bmi">
        <button>Calculate Again</button>
      </Link>

      <br />

      <Link to="/">
        Back to Home
      </Link>
    </div>
  );
}

export default Result;
