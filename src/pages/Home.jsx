import { useState, useEffect } from "react";
import { fetchProducts } from "../services/productService";
import ProductGrid from "../components/ProductGrid";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    //take data from api
    async function loadProducts() {
      try {
        const data = await fetchProducts();
        setProducts(data.results);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div id="products">
      <h1>All Products</h1>

      <ProductGrid products={products}/>
    </div>
  );
}
