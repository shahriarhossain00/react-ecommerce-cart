import { Link } from "react-router-dom";
import { useState } from "react";
import useCart from "../hooks/useCart";
import CartDrawer from "./CartDrawer";
import "../CSS/Navbar.css";

export default function Navbar() {
  const { cart } = useCart();

  const [drawerOpen, setDrawerOpen] = useState(false);

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        React JS Application
      </Link>

      <button className="navbar-cart" onClick={() => setDrawerOpen(true)}>
        Cart ({totalQuantity})
      </button>

      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </nav>
  );
}
