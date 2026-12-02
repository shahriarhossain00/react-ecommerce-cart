const API_URL = import.meta.env.VITE_PRODUCT_API_URL;

export async function fetchProducts() {
  if (!API_URL) {
    throw new Error("Product API URL is missing.");
  }

  const allProducts = [];
  const url = new URL(API_URL);
  let currentPage = 1;
  let totalPages;

  do {
    url.searchParams.set("page", currentPage);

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

    if (!Number.isInteger(data.total_pages) || data.total_pages < 0) {
      throw new Error("Invalid pagination data.");
    }

    allProducts.push(...data.results);

    totalPages = data.total_pages;
    currentPage++;
  } while (currentPage <= totalPages);

  return {
    results: allProducts, 
    count: allProducts.length, //total product
  };
}