import { useState, useEffect } from "react";
import ProductGrid from "../components/ProductGrid";
import "../CSS/Home.css";

const API_URL = import.meta.env.VITE_PRODUCT_API_URL;

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    console.count("Home effect executed");
    async function loadProducts() {
      try {
        if (!API_URL) {
          throw new Error("Product API URL is missing.");
        }

        const url = new URL(API_URL);

        url.searchParams.set("page", currentPage);

        console.count("API request");

        const response = await fetch(url.toString(), {
          method: "GET",
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch products: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data?.results)) {
          throw new Error("Invalid product data format.");
        }

        setProducts(data.results);
        setTotalPages(data.total_pages);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [currentPage]);

  //scroll to top when page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [currentPage]);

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
        value={sortOrder} //taking selected option from State
        onChange={(event) => setSortOrder(event.target.value)} //State update when option is changing
      >
        <option value="">Default</option>
        <option value="low-to-high">Price: Low to High</option>
        <option value="high-to-low">Price: High to Low</option>
      </select>

      <div className="products-toolbar">
        <p>{filteredProducts.length} products found</p>

        <div className="pagination top-pagination">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage <= 1}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage >= totalPages}
          >
            Next
          </button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <ProductGrid products={sortedProducts} />
      )}

      <div className="pagination">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage <= 1}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
