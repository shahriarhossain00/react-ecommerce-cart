import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { fetchProducts } from "../services/productService";
import "../CSS/ProductDetails.css";
import useCart from "../hooks/useCart";

export default function ProductDetails() {
  const { addToCart } = useCart();
  const { id } = useParams(); //take product id from URL

  const [product, setProducts] = useState(null);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError(null);
      setProducts(null);

      try {
        const data = await fetchProducts();
        const selectedProduct = data.results.find(
          (item) => item.id === Number(id),
        );
        setProducts(selectedProduct || null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="product-details">
      <div className="product-details-image">
        <img src={product.main_image} alt={product.name} />
      </div>
      <div className="product-details-info">
        <h1>{product.name}</h1>
        <p>Brand: {product.brand_name}</p>
        <p>SKU: {product.sku}</p>
        <p>MRP: {product.mrp}</p>
        <p>DP: {product.dp}</p>
        <p>Stock: {product.stock > 0 ? "In Stock" : "Out of Stock"}</p>
        <p>Available Quantity: {product.stock}</p>
        <h3>Description</h3>
        <p>{product.short_description}</p>
        <button
          disabled={product.stock <= 0}
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
