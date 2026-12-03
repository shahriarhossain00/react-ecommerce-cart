import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Cart from "../pages/Cart";
import "../CSS/CartModal.css";

export default function CartModal({ open, onClose }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      aria-label="Shopping Cart"
    >
      <DialogContent>
        <Cart />

        <div className="cart-modal-footer">
          <button className="cart-modal-close" onClick={onClose}>
            Close
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
