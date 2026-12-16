import type { Category, ProductSort } from "../types/api";

type Props = {
  keyword: string;
  categoryId: string;
  sort: ProductSort;
  categories: Category[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: ProductSort) => void;
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar">
      <input
        type="text"
        placeholder="Tìm sản phẩm..."
        aria-label="Tìm sản phẩm"
        value={props.keyword}
        onChange={(e) => props.onKeywordChange(e.target.value)}
      />
      <select
        aria-label="Lọc theo danh mục"
        value={props.categoryId}
        onChange={(e) => props.onCategoryChange(e.target.value)}
      >
        <option value="">Tất cả danh mục</option>
        {props.categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <select
        aria-label="Sắp xếp sản phẩm"
        value={props.sort}
        onChange={(e) => props.onSortChange(e.target.value as ProductSort)}
      >
        <option value="newest">Mới nhất</option>
        <option value="price_asc">Giá tăng dần</option>
        <option value="price_desc">Giá giảm dần</option>
      </select>
    </div>
  );
}
