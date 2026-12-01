import { Link } from "react-router-dom";
import "../CSS/Navbar.css";
import useCart from "../hooks/useCart";

export default function Navbar() {
  const { cart } = useCart();
  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
  return (
    <nav className="navbar">
      <div className="navbar-logo">React Project</div>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/">Products</Link>
      </div>

      <Link to="./cart" className="navbar-cart">
        Cart ({totalQuantity})
      </Link>
    </nav>
  );
}
