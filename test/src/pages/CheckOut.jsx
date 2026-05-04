import React from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/CheckOut.css";
import { FaCheck } from "react-icons/fa";

export default function Checkout() {
    const navigate = useNavigate();

    return (
        <div className="checkout-container">

            <div className="checkout-card">

                <div className="check-icon"><FaCheck/></div>

                <h1>Order Placed Successfully!</h1>

                <p>Thank you for your order. Your food is being prepared 🍔</p>

                <button onClick={() => navigate("/menu")}>
                    Back to Menu
                </button>

            </div>

        </div>
    );
}