import { CartContext } from "./cartContextValue";
import { useState, useEffect } from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      const parsedCart = JSON.parse(savedCart);

      return Array.isArray(parsedCart) ? parsedCart : [];
    } catch {
      return [];
    }
  });

  const [notification, setNotification] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  }, [cart]);

  function addToCart(product) {
    const existingProduct = cart.find((item) => item.id === product.id);

    if (
      product.stock <= 0 ||
      (existingProduct?.quantity ?? 0) >= product.stock
    ) {
      setNotification({
        open: true,
        message: "Stock limit reached!",
        severity: "warning",
      });
      return;
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        if (existingItem.quantity >= product.stock) return prevCart;

        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...prevCart,
        {
          id: product.id,
          name: product.name,
          main_image: product.main_image,
          dp: product.dp,
          stock: product.stock,
          quantity: 1,
        },
      ];
    });

    setNotification({
      open: true,
      message: "Product added to cart!",
      severity: "success",
    });
  }

  //product + and -
  function increaseQuantity(id) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity < item.stock
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }
  function decreaseQuantity(id) {
    const selectedItem = cart.find((item) => item.id === id);

    if (!selectedItem) return;

    if (selectedItem.quantity <= 1) {
      removeFromCart(id);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
      ),
    );
  }

  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));

    setNotification({
      open: true,
      message: "Product removed from cart!",
      severity: "success",
    });
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
      }}
    >
      {children}
      <Snackbar
        open={notification.open}
        autoHideDuration={5000}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        onClose={() => setNotification((prev) => ({ ...prev, open: false }))}
      >
        <Alert
          severity={notification.severity} //Success or Warning
          variant="filled" //alert bg style
          onClose={() => setNotification((prev) => ({ ...prev, open: false }))}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </CartContext.Provider>
  );
}
