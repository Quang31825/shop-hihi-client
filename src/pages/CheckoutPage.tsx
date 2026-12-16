import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart";
import { getErrorMessage } from "../services/api";
import { createOrder } from "../services/orderService";
import { useAuth } from "../hooks/useAuth";
import { formatPrice } from "../utils/format";

type FormData = {
  customerName: string;
  phone: string;
  address: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormData>({
    customerName: user?.fullName ?? "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  if (items.length === 0) {
    return (
      <div className="container status">
        <p>Giỏ hàng đang trống.</p>
        <Link to="/">← Tiếp tục mua sắm</Link>
      </div>
    );
  }

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setServerError("");
  };

  const validate = () => {
    const nextErrors: FormErrors = {};
    if (form.customerName.trim().length < 2) {
      nextErrors.customerName = "Họ tên tối thiểu 2 ký tự.";
    }
    if (!/^0\d{9}$/.test(form.phone.trim())) {
      nextErrors.phone = "Số điện thoại gồm 10 số, bắt đầu bằng 0.";
    }
    if (form.address.trim().length < 5) {
      nextErrors.address = "Địa chỉ tối thiểu 5 ký tự.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    setServerError("");
    try {
      const order = await createOrder({
        ...form,
        customerName: form.customerName.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          quantity,
        })),
      });
      clear();
      navigate(`/orders/${order.id}`, { replace: true });
    } catch (error: unknown) {
      setServerError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container checkout-layout">
      <form className="checkout-form" onSubmit={handleSubmit} noValidate>
        <h1>Thông tin giao hàng</h1>
        <label>
          Họ tên
          <input
            autoComplete="name"
            value={form.customerName}
            onChange={(event) =>
              handleChange("customerName", event.target.value)
            }
            aria-invalid={Boolean(errors.customerName)}
            aria-describedby={errors.customerName ? "customer-name-error" : undefined}
          />
          {errors.customerName && (
            <small id="customer-name-error" className="field-error">
              {errors.customerName}
            </small>
          )}
        </label>
        <label>
          Số điện thoại
          <input
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => handleChange("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <small id="phone-error" className="field-error">
              {errors.phone}
            </small>
          )}
        </label>
        <label>
          Địa chỉ
          <textarea
            rows={3}
            autoComplete="street-address"
            value={form.address}
            onChange={(event) => handleChange("address", event.target.value)}
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "address-error" : undefined}
          />
          {errors.address && (
            <small id="address-error" className="field-error">
              {errors.address}
            </small>
          )}
        </label>
        {serverError && (
          <p className="checkout-error" role="alert">
            {serverError}
          </p>
        )}
        <button className="btn checkout-submit" type="submit" disabled={submitting}>
          {submitting ? "Đang gửi..." : `Đặt hàng · ${formatPrice(total)}`}
        </button>
      </form>

      <aside className="order-summary">
        <h2>Đơn hàng ({items.length} sản phẩm)</h2>
        {items.map(({ product, quantity }) => (
          <p className="order-summary-item" key={product.id}>
            <span>
              {product.name} × {quantity}
            </span>
            <strong>{formatPrice(product.price * quantity)}</strong>
          </p>
        ))}
        <p className="order-summary-total">
          Tổng cộng <strong>{formatPrice(total)}</strong>
        </p>
      </aside>
    </div>
  );
}
