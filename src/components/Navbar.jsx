import { Link } from "react-router-dom";
import useCart from "../hooks/useCart";
import "../CSS/Navbar.css";

export default function Navbar() {
  const { cart } = useCart();

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        React JS Application
      </Link>

      <Link to="/cart" className="navbar-cart">
        Cart ({totalQuantity})
      </Link>
    </nav>
  );
}
