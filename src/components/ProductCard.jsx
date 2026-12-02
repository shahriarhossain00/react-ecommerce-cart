import { Link } from "react-router-dom";
import "../CSS/ProductCard.css";
import useCart from "../hooks/useCart";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">  {/*Dynamic url*/}
        <img src={product.main_image} alt={product.name} />
        <h3>{product.name}</h3>
      </Link>

      <p>MRP: {product.mrp}</p>
      <p>DP: {product.dp}</p>

      <p>Stock: {product.stock > 0 ? "In Stock" : "Out of Stock"}</p>
      <button disabled={product.stock <= 0} onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}
