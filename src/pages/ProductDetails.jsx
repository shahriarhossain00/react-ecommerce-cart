import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import DOMPurify from "dompurify";
import "../CSS/ProductDetails.css";
import useCart from "../hooks/useCart";

const API_URL = import.meta.env.VITE_PRODUCT_API_URL;

export default function ProductDetails() {
  const { addToCart } = useCart();
  const { id } = useParams();

  const [product, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError(null);
      setProducts(null);

      try {
        if (!API_URL) {
          throw new Error("Product API URL is missing.");
        }

        const url = new URL(API_URL);
        let currentPage = 1;
        let totalPages = 1;

        while (currentPage <= totalPages) {
          url.searchParams.set("page", currentPage);

          const response = await fetch(url.toString(), {
            method: "GET",
            signal: controller.signal,
          });

          if (!response.ok) {
            throw new Error("Failed to fetch products.");
          }

          const data = await response.json();

          if (
            !Array.isArray(data.results) ||
            !Number.isInteger(data.total_pages) ||
            data.total_pages < 0
          ) {
            throw new Error("Invalid product data.");
          }

          totalPages = data.total_pages;

          const selectedProduct = data.results.find(
            (item) => item.id === Number(id),
          );

          if (selectedProduct) {
            setProducts(selectedProduct);
            break;
          }

          currentPage++;
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <div className="loading-details">Loading...</div>;
  }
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
        <div
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(product.short_description || ""),
          }}
        />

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
