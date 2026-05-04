import React, { useContext, useState } from "react";
import { AuthContext } from "../App";
import "../assets/css/Header.css";
import { FaShoppingCart } from "react-icons/fa";
import CartModal from "../components/CartModel"; 

export default function Header() {
  const { cart } = useContext(AuthContext);
  const [open, setOpen] = useState(false); 

  // total items
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <>
      <header className="header">
        <div className="header-container">

          {/* LEFT */}
          <div className="header-left">
            <h1 className="logo">Food's Restaurant</h1>
{/* 
            <div className="search-box">
              <input type="search" placeholder="Search..." />
            </div> */}
          </div>

          {/* RIGHT */}
          <div className="header-right">
            <div className="cart-box" onClick={() => setOpen(true)}>
              <FaShoppingCart className="cart-icon" />

              {cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
              )}
            </div>
          </div>

        </div>
      </header>

      {/* Modal */}
      <CartModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}