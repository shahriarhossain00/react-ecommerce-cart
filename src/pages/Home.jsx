import { useState, useEffect } from "react";
import { fetchProducts } from "../services/productService";
import ProductGrid from "../components/ProductGrid";
import "../CSS/Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchProducts();
        setProducts(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  //array of product, which product match with search
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    const matchesBrand =
      selectedBrand === "" || product.brand_name === selectedBrand;

    return matchesSearch && matchesBrand;
  });

  //Sorting logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "low-to-high") {
      return a.dp - b.dp;
    }

    if (sortOrder === "high-to-low") {
      return b.dp - a.dp;
    }

    return 0;
  });

  const brands = [
    ...new Set(products.map((product) => product.brand_name).filter(Boolean)), //remove the duplicate brand //taking brand name from all product
  ];

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div id="products">
      <h1>All Products</h1>

      <input
        type="search"
        placeholder="Search products..."
        aria-label="Search products"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />

      <select
        aria-label="Filter by brand"
        value={selectedBrand} //taking selected brand from state
        onChange={(event) => setSelectedBrand(event.target.value)} //if changing the brand , then update the State
      >
        <option value="">All Brands</option>

        {/* making option for each brand */}
        {brands.map((brand) => (
          <option key={brand} value={brand}>
            {brand}
          </option>
        ))}
      </select>

      <select
        aria-label="Sort by price"
        value={sortOrder}  //taking selected option from State
        onChange={(event) => setSortOrder(event.target.value)} //State update when option is changing
      >
        <option value="">Default</option>  
        <option value="low-to-high">Price: Low to High</option>
        <option value="high-to-low">Price: High to Low</option>
      </select>

      <p>{filteredProducts.length} products found</p>

      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <ProductGrid products={sortedProducts} />
      )}
    </div>
  );
}
