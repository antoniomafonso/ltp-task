import type { Product } from "~/types/product";

const API = "https://dummyjson.com";

interface GetProductsOptions {
  limit?: number;
  skip?: number;
  category?: string;
  sortBy?: "title" | "price";
  order?: "asc" | "desc";
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export async function getProducts({
  limit = 9,
  skip = 0,
  category,
  sortBy,
  order,
}: GetProductsOptions = {}): Promise<ProductsResponse> {
  let url = `${API}/products`;

  if (category && category !== "all") {
    url = `${API}/products/category/${category}`;
  }

  const params = new URLSearchParams();

  params.set("limit", String(limit));
  params.set("skip", String(skip));

  if (sortBy) {
    params.set("sortBy", sortBy);
  }

  if (order) {
    params.set("order", order);
  }

  const response = await fetch(`${url}?${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

export async function getProduct(id: number): Promise<Product> {
  const response = await fetch(`${API}/products/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}

export async function getCategories(): Promise<string[]> {
  const response = await fetch(`${API}/products/category-list`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
}
