import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import useCart from "../hooks/useCart";
import "../CSS/Cart.css";

export default function Cart() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } =
    useCart();
  const navigate = useNavigate();
  const previousCartLength = useRef(cart.length);

  useEffect(() => {
    if (previousCartLength.current > 0 && cart.length === 0) {
      navigate("/", { replace: true });
    }

    previousCartLength.current = cart.length;
  }, [cart.length, navigate]);

  const totalPrice = cart.reduce(
    (total, item) => total + item.dp * item.quantity,
    0,
  );

  if (cart.length === 0) {
    return <h2 className="empty-cart-page">Your cart is empty.</h2>;
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.main_image} alt={item.name} />
          <h3>{item.name}</h3>

          <div className="cart-item-info">
            <p>Price: {item.dp} TK</p>

            <div className="quantity-controls">
              <button onClick={() => decreaseQuantity(item.id)}>-</button>

              <p>{item.quantity}</p>

              <button
                onClick={() => increaseQuantity(item.id)}
                disabled={item.quantity >= item.stock}
              >
                +
              </button>
            </div>

            <p>Subtotal: {(item.dp * item.quantity).toFixed(2)} TK</p>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h2>Total Price: {totalPrice.toFixed(2)} TK</h2>
    </div>
  );
}
