import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Order } from "../types/api";
import { getErrorMessage } from "../services/api";
import { getOrderById } from "../services/orderService";
import { formatPrice } from "../utils/format";

type OrderLoadResult = {
  id: string | undefined;
  order: Order | null;
  error: string;
};

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [result, setResult] = useState<OrderLoadResult | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    getOrderById(Number(id), controller.signal)
      .then((order) => setResult({ id, order, error: "" }))
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) {
          setResult({
            id,
            order: null,
            error: getErrorMessage(requestError),
          });
        }
      });

    return () => controller.abort();
  }, [id]);

  const currentResult = result?.id === id ? result : null;
  const loading = currentResult === null;
  const order = currentResult?.order ?? null;
  const error = currentResult?.error ?? "";

  if (loading) {
    return <p className="container status">Đang tải thông tin đơn hàng...</p>;
  }
  if (error || !order) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy đơn hàng."}</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  return (
    <section className="container order-confirmation">
      <div className="confirmation-heading">
        <span className="confirmation-check" aria-hidden="true">
          ✓
        </span>
        <p className="confirmation-eyebrow">Shop Hihi</p>
        <h1>Đặt hàng thành công</h1>
        <p>Cảm ơn bạn đã mua sắm. Chúng tôi sẽ liên hệ để xác nhận đơn hàng.</p>
      </div>

      <div className="confirmation-details">
        <h2>Đơn hàng #{order.id}</h2>
        <dl>
          <div>
            <dt>Người nhận</dt>
            <dd>{order.customerName}</dd>
          </div>
          <div>
            <dt>Số điện thoại</dt>
            <dd>{order.phone}</dd>
          </div>
          <div>
            <dt>Địa chỉ</dt>
            <dd>{order.address}</dd>
          </div>
          <div>
            <dt>Trạng thái</dt>
            <dd>{order.status}</dd>
          </div>
        </dl>

        <div className="confirmation-items">
          {order.items.map((item) => (
            <div className="confirmation-item" key={item.productId}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>{formatPrice(item.unitPrice * item.quantity)}</span>
            </div>
          ))}
        </div>
        <p className="confirmation-total">
          Tổng cộng <strong>{formatPrice(order.total)}</strong>
        </p>
      </div>

      <Link to="/" className="btn confirmation-home">
        Tiếp tục mua sắm
      </Link>
    </section>
  );
}
