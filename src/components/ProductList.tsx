import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

type Props = {
  id?: string;
  title: string;
  items: Product[];
  onAdd: (product: Product) => void;
};

export default function ProductList({ id, title, items, onAdd }: Props) {
  return (
    <section id={id} className="container product-section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <span className="product-count">{items.length} sản phẩm</span>
      </div>
      {items.length === 0 ? (
        <p className="empty-message">Không tìm thấy sản phẩm phù hợp.</p>
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </section>
  );
}
