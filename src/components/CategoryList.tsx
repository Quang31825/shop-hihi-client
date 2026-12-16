import type { Category } from "../types/api";

type Props = {
  categories: Category[];
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
};

export default function CategoryList({
  categories,
  selectedCategory,
  onSelectCategory,
}: Props) {
  return (
    <section id="categories" className="container category-section">
      <div className="category-heading">
        <div>
          <h2 className="section-title">Danh mục sản phẩm</h2>
        </div>
      </div>
      <div className="category-list">
        <button
          type="button"
          className={`category-item ${!selectedCategory ? "active" : ""}`}
          onClick={() => onSelectCategory?.("")}
        >
          Tất cả
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`category-item ${selectedCategory === String(cat.id) ? "active" : ""}`}
            onClick={() => onSelectCategory?.(String(cat.id))}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </section>
  );
}
