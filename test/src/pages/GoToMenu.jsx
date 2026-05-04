import React from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/GoToMenu.css";

export default function GoToMenu() {
  const navigate = useNavigate();

  return (
    <div className="goto-container">
      <div className="goto-card">

        <h1>Welcome to Food's Restaurant 🍽️</h1>
        <p>Delicious food is just a click away</p>

        <button onClick={() => navigate("/menu")}>
          Go To Menu
        </button>

      </div>
    </div>
  );
}