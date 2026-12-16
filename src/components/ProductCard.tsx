import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const outOfStock = product.stock === 0;
  return (
    <article className={`product-card${outOfStock ? " is-out-of-stock" : ""}`}>
      <div className="product-image-wrap">
        <Link to={`/products/${product.id}`} aria-label={`Xem ${product.name}`}>
          <img
            src={product.image || "https://placehold.co/400x300?text=Shop+Hihi"}
            alt={product.name}
            data-source="photo"
            data-subject={product.name}
          />
        </Link>
        {outOfStock && <span className="badge-out-of-stock">Hết hàng</span>}
      </div>
      <div className="product-body">
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
          <span className={`stock-status ${outOfStock ? "out" : "in"}`}>
            {outOfStock ? "Tạm hết" : "Còn hàng"}
          </span>
        </div>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <p className="product-price">{formatPrice(product.price)}</p>
        <button className="btn btn-buy" disabled={outOfStock} onClick={() => add(product)}>
          {outOfStock ? "Tạm hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}
