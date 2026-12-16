import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import CategoryList from "../components/CategoryList";
import Pagination from "../components/Pagination";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import type { Category, ProductPage, ProductSort } from "../types/api";
import { getErrorMessage } from "../services/api";
import { getCategories, getProducts } from "../services/productService";

export default function HomePage() {
  const [data, setData] = useState<ProductPage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryError, setCategoryError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [keyword, setKeyword] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [sort, setSort] = useState<ProductSort>("newest");
  const [page, setPage] = useState(1);

  useEffect(() => {
    getCategories()
      .then((result) => {
        setCategories(result);
        setCategoryError("");
      })
      .catch((requestError: unknown) =>
        setCategoryError(getErrorMessage(requestError)),
      );
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      getProducts(
        {
          keyword: keyword || undefined,
          categoryId: categoryId ? Number(categoryId) : undefined,
          sort,
          page,
          limit: 8,
        },
        controller.signal,
      )
        .then((result) => {
          setData(result);
          setError("");
        })
        .catch((requestError: unknown) => {
          if (!controller.signal.aborted) {
            setError(getErrorMessage(requestError));
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 400);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [keyword, categoryId, sort, page]);

  const changeFilter = <T,>(
    current: T,
    next: T,
    setValue: (value: T) => void,
  ) => {
    if (current === next) return;
    setLoading(true);
    setValue(next);
    setPage(1);
  };

  return (
    <>
      <Banner />
      <CategoryList
        categories={categories}
        selectedCategory={categoryId}
        onSelectCategory={(value) =>
          changeFilter(categoryId, value, setCategoryId)
        }
      />
      <SearchBar
        keyword={keyword}
        categoryId={categoryId}
        sort={sort}
        categories={categories}
        onKeywordChange={(value) =>
          changeFilter(keyword, value, setKeyword)
        }
        onCategoryChange={(value) =>
          changeFilter(categoryId, value, setCategoryId)
        }
        onSortChange={(value) => changeFilter(sort, value, setSort)}
      />
      {categoryError && (
        <p className="container status error" role="alert">
          Không tải được danh mục: {categoryError}
        </p>
      )}
      {error && <p className="container status error">{error}</p>}
      {loading && !data && (
        <p className="container status">Đang tải sản phẩm...</p>
      )}
      {!loading && !error && data?.items.length === 0 && (
        <p className="container status">Không tìm thấy sản phẩm phù hợp.</p>
      )}
      {data && data.items.length > 0 && (
        <div className={loading ? "loading-fade" : ""}>
          <ProductList id="products" title="Sản phẩm" items={data.items} />
          <p className="container product-count">
            Hiển thị {data.items.length}/{data.total} sản phẩm
          </p>
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onChange={(nextPage) => {
              setLoading(true);
              setPage(nextPage);
            }}
          />
        </div>
      )}
    </>
  );
}
