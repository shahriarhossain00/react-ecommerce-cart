import Drawer from "@mui/material/Drawer";
import useCart from "../hooks/useCart";
import { useNavigate } from "react-router-dom";
import "../CSS/CartDrawer.css";
import { useState } from "react";
import CartModal from "./CartModal";

export default function CartDrawer({ open, onClose }) {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } =
    useCart();

  const navigate = useNavigate();
  const [cartModalOpen, setCartModalOpen] = useState(false);

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.dp * item.quantity,
    0,
  );

  function handleRemove(id) {
    removeFromCart(id);

    if (cart.length === 1) {
      onClose();
      navigate("/");
    }
  }

  function handleDecrease(item) {
    if (item.quantity <= 1) {
      handleRemove(item.id);
    } else {
      decreaseQuantity(item.id);
    }
  }

  function handleViewCart() {
    onClose();
    setCartModalOpen(true);
  }

  return (
    <>
      <Drawer anchor="right" open={open} onClose={onClose}>
        <div className="cart-drawer">
          <div className="drawer-header">
            <h2>Your Cart ({totalQuantity})</h2>
            <button onClick={onClose} aria-label="Close cart">
              ×
            </button>
          </div>

          <div className="drawer-products">
            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty.</p>
            ) : (
              cart.map((item) => (
                <div className="drawer-item" key={item.id}>
                  <img src={item.main_image} alt={item.name} />

                  <div className="drawer-item-info">
                    <h4>{item.name}</h4>

                    <p>Price: {item.dp} TK</p>

                    <div className="drawer-quantity">
                      <button onClick={() => handleDecrease(item)}>-</button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        disabled={item.quantity >= item.stock}
                      >
                        +
                      </button>
                    </div>

                    <p>Subtotal: {(item.dp * item.quantity).toFixed(2)} TK</p>
                  </div>

                  <button
                    className="drawer-remove"
                    onClick={() => handleRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="drawer-footer">
            <h3>Subtotal: {totalPrice.toFixed(2)} TK</h3>

            <div className="drawer-actions">
              <button onClick={handleViewCart}>View Cart</button>

              <button disabled>Checkout</button>
            </div>
          </div>
        </div>
      </Drawer>

      <CartModal open={cartModalOpen} onClose={() => setCartModalOpen(false)} />
    </>
  );
}
