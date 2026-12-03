import { CartContext } from "./cartContextValue";
import { useState, useEffect } from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Slide from "@mui/material/Slide";
import SvgIcon from "@mui/material/SvgIcon";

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
        if (existingItem.quantity >= product.stock) {
          return prevCart;
        }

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
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  }

  function removeFromCart(id) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));

    setNotification({
      open: true,
      message: "Product removed from cart!",
      severity: "success",
      type: "remove",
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
        autoHideDuration={3000}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        sx={{
          top: { xs: "75px", sm: "90px" },
        }}
        slots={{ transition: Slide }}
        slotProps={{
          transition: {
            direction: "left",
          },
        }}
        onClose={(event, reason) => {
          if (reason === "clickaway") return;

          setNotification((prev) => ({
            ...prev,
            open: false,
          }));
        }}
      >
        <Alert
          severity={notification.severity}
          variant="standard"
          sx={{
            backgroundColor: "#ffffff",
            color: "#333333",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.12)",
            padding: "10px 16px",
            alignItems: "center",
            fontSize: "14px",
            "& .MuiAlert-icon": {
              fontSize: "26px",
            },
          }}
          icon={
            notification.type === "remove" ? (
              <SvgIcon sx={{ color: "#dc2626" }}>
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
              </SvgIcon>
            ) : undefined
          }
          onClose={() =>
            setNotification((prev) => ({
              ...prev,
              open: false,
            }))
          }
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </CartContext.Provider>
  );
}
