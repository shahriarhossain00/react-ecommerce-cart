const API_URL = import.meta.env.VITE_PRODUCT_API_URL;

export async function fetchProducts() {
  if (!API_URL) {
    throw new Error("Product API URL is missing.");
  }

  const response = await fetch(API_URL, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data?.results)) {
    throw new Error("Invalid product data format.");
  }

  return data;
}
