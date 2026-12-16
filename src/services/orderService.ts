import type { Order, OrderInput } from "../types/api";
import { api } from "./api";

export async function createOrder(input: OrderInput): Promise<Order> {
  const response = await api.post<Order>("/orders", input);
  return response.data;
}

export async function getOrderById(
  id: number,
  signal?: AbortSignal,
): Promise<Order> {
  const response = await api.get<Order>(`/orders/${id}`, { signal });
  return response.data;
}

export type OrderSummary = {
  id: number;
  total: number;
  status: string;
  createdAt: string;
};

export async function getMyOrders(): Promise<OrderSummary[]> {
  const response = await api.get<OrderSummary[]>("/orders/my");
  return response.data;
}
