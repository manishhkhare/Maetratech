import React, { useContext } from "react";
import { AuthContext } from "../App";
import "../assets/css/Header.css";
import { FaMinus, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { data as itemsData } from "../assets/data/menu"; // 👈 correct import

export default function CartModal({ isOpen, onClose }) {
    const { cart, setCart, setOrder } = useContext(AuthContext);
    const navigate = useNavigate();

    if (!isOpen) return null;

    // ✅ convert array → object
    const itemsMap = itemsData.reduce((acc, item) => {
        acc[item.id] = item;
        return acc;
    }, {});

    const addItem = (id) => {
        setCart((prev) => ({
            ...prev,
            [id]: (prev[id] || 0) + 1,
        }));
    };

    const removeItem = (id) => {
        setCart((prev) => ({
            ...prev,
            [id]: Math.max((prev[id] || 0) - 1, 0),
        }));
    };

    const total = Object.keys(cart).reduce((sum, id) => {
        const item = itemsMap[id];
        const qty = cart[id];

        if (!item || qty <= 0) return sum;

        return sum + qty * item.price;
    }, 0);

    const items = Object.keys(cart).filter(
        (id) => cart[id] > 0 && itemsMap[id] // ✅ safe filter
    );

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>

                <h2 className="title">Order Summary</h2>

                {items.length === 0 && <p className="empty">Cart is empty</p>}

                {items.map((id) => (
                    <div className="cart-row" key={id}>
                        <div className="left">
                            <p className="item-name">{itemsMap[id].name}</p>
                            <p className="item-price">₹{itemsMap[id].price}</p>
                        </div>

                        <div className="right">
                            <span className="qty">{cart[id]}</span>

                            <div className="btns">
                                <button onClick={() => addItem(Number(id))}>
                                    <FaPlus />
                                </button>
                                <button onClick={() => removeItem(Number(id))}>
                                    <FaMinus />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {items.length > 0 && (
                    <p className="total">Total (INR): ₹{total}</p>
                )}

                <div className="actions">
                    <button
                        className="checkout"
                        disabled={items.length === 0}
                        onClick={() => {
                            setOrder(cart);
                            setCart({});
                            onClose();
                            navigate("/checkout");
                        }}
                    >
                        SAVE AND CHECKOUT
                    </button>

                    <button className="cancel" onClick={onClose}>
                        CANCEL
                    </button>
                </div>

            </div>
        </div>
    );
}