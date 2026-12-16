import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProductById } from "../services/productService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type ProductLoadResult = {
  id: string | undefined;
  product: Product | null;
  error: string;
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [result, setResult] = useState<ProductLoadResult | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    getProductById(Number(id), controller.signal)
      .then((product) => setResult({ id, product, error: "" }))
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) {
          setResult({
            id,
            product: null,
            error: getErrorMessage(requestError),
          });
        }
      });

    return () => controller.abort();
  }, [id]);

  const currentResult = result?.id === id ? result : null;
  const loading = currentResult === null;
  const product = currentResult?.product ?? null;
  const error = currentResult?.error ?? "";

  if (loading) return <p className="container status">Đang tải...</p>;
  if (error || !product) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy sản phẩm."}</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };

  return (
    <div className="container detail">
      <img
        src={product.image || "https://placehold.co/600x450?text=Shop+Hihi"}
        alt={product.name}
      />
      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="product-price detail-price">{formatPrice(product.price)}</p>
        <p>{product.description}</p>
        <p>Còn lại: {product.stock} sản phẩm</p>
        {product.stock > 0 ? (
          <div className="detail-actions">
            <input
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(e) =>
                setQuantity(
                  Math.min(product.stock, Math.max(1, Number(e.target.value) || 1)),
                )
              }
            />
            <button className="btn" onClick={handleBuy}>
              Mua ngay
            </button>
          </div>
        ) : (
          <span className="badge-out">Hết hàng</span>
        )}
      </div>
    </div>
  );
}
