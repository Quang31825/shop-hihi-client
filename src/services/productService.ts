import type { Product } from "../data/products";
import type { Category, ProductPage, ProductQuery } from "../types/api";
import { api } from "./api";

export async function getProducts(
  query: ProductQuery = {},
  signal?: AbortSignal,
): Promise<ProductPage> {
  const response = await api.get<ProductPage>("/products", {
    params: query,
    signal,
  });
  return response.data;
}

export async function getProductById(
  id: number,
  signal?: AbortSignal,
): Promise<Product> {
  const response = await api.get<Product>(`/products/${id}`, { signal });
  return response.data;
}

export async function getCategories(): Promise<Category[]> {
  const response = await api.get<Category[]>("/categories");
  return response.data;
}
