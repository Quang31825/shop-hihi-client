import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { OrderSummary } from "../services/orderService";
import { getMyOrders } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";

const ORDER_STATUS: Record<string, string> = {
  pending: "Đang chờ xác nhận",
  confirmed: "Đã xác nhận",
  shipping: "Đang giao",
  done: "Đã hoàn thành",
  cancelled: "Đã hủy",
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<OrderSummary[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyOrders()
      .then(setOrders)
      .catch((requestError: unknown) => setError(getErrorMessage(requestError)));
  }, []);

  if (error) {
    return <p className="container status account-error" role="alert">{error}</p>;
  }
  if (!orders) {
    return <p className="container status">Đang tải đơn hàng...</p>;
  }

  return (
    <section className="container account-content">
      <h1>Đơn hàng của tôi</h1>
      {orders.length === 0 ? (
        <p className="empty">Bạn chưa có đơn hàng nào.</p>
      ) : (
        <div className="table-scroll">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td><Link to={`/orders/${order.id}`}>#{order.id}</Link></td>
                  <td>{new Date(order.createdAt).toLocaleString("vi-VN")}</td>
                  <td>{formatPrice(order.total)}</td>
                  <td>{ORDER_STATUS[order.status] ?? order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
