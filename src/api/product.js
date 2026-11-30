
import { api } from "./client";

// Fetch all products with pagination.
export async function fetchProducts({
  limit = 12,
  skip = 0,
  signal,
} = {}) {
  const { data } = await api.get("/products", {
    params: { limit, skip },
    signal,
  });

  return data;
}

// Fetch products by category.
export async function fetchProductsByCategory(category, { signal } = {}) {
  const { data } = await api.get(
    `/products/category/${encodeURIComponent(category)}`,
    { signal }
  );

  return data;
}

// Fetch one product by ID.
export async function fetchProduct(id, { signal } = {}) {
  const { data } = await api.get(`/products/${id}`, { signal });
  return data;
}

// Fetch product categories.
export async function fetchCategories({ signal } = {}) {
  const { data } = await api.get("/products/category-list", {
    signal,
  });

  return data;
}

// Create a product.
export async function createProduct(product) {
  const { data } = await api.post("/products/add", product);
  return data;
}

// Delete a product.
export async function deleteProduct(id) {
  const { data } = await api.delete(`/products/${id}`);
  return data;
}

// Update a product.
export async function updateProduct({ id, updates }) {
  const { data } = await api.patch(`/products/${id}`, updates);
  return data;
}

// Search products by title or keyword.
export async function searchProducts(query, { signal } = {}) {
  const { data } = await api.get("/products/search", {
    params: { q: query },
    signal,
  });

  return data;
}
