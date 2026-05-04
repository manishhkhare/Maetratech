import React, { useContext } from "react";
import "../assets/css/Menu.css";
import { AuthContext } from "../App";
import { FaMinus, FaPlus } from "react-icons/fa";
import { data } from "../assets/data/menu";



export default function Menu() {
  const { cart, setCart } = useContext(AuthContext);

  const addItem = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
  };

  const removeItem = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: Math.max((prev[item.id] || 0) - 1, 0),
    }));
  };

  return (
    <div className="menu-container">
      {data.map((item) => {
        const quantity = cart[item.id] || 0;
        const cost = quantity * item.price;

        return (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="card-body">
              <h2>{item.name}</h2>
              <p>Price: ₹{item.price}</p>

              {quantity > 0 && (
                <>
                  <p>Total: {quantity}</p>
                  <p>Cost: ₹{cost}</p>
                </>
              )}

              <div className="btn-group">
                <button onClick={() => addItem(item)}><FaPlus /></button>

                <button
                  onClick={() => removeItem(item)}
                  disabled={quantity === 0}  //  important fix
                >
               <FaMinus />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}