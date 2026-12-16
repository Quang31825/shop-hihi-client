import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "../../data/products";
import type { Category } from "../../types/api";
import { getErrorMessage } from "../../services/api";
import {
  createProduct,
  deleteProduct,
  getCategories,
  getProducts,
  updateProduct,
} from "../../services/productService";
import type { ProductInput } from "../../services/productService";
import { formatPrice } from "../../utils/format";

const EMPTY_FORM: ProductInput = {
  name: "",
  price: 0,
  stock: 0,
  categoryId: 0,
  image: "",
  description: "",
};

function loadProductData() {
  return Promise.all([
    getProducts({ page: 1, limit: 50, sort: "newest" }),
    getCategories(),
  ]);
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<ProductInput>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    try {
      const [page, availableCategories] = await loadProductData();
      setProducts(page.items);
      setCategories(availableCategories);
    } catch (requestError: unknown) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    loadProductData()
      .then(([page, availableCategories]) => {
        if (!active) return;
        setProducts(page.items);
        setCategories(availableCategories);
      })
      .catch((requestError: unknown) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);
    try {
      if (editingId !== null) {
        await updateProduct(editingId, form);
        setMessage("Đã cập nhật sản phẩm.");
      } else {
        await createProduct(form);
        setMessage("Đã thêm sản phẩm.");
      }
      resetForm();
      await load();
    } catch (requestError: unknown) {
      setError(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      price: product.price,
      stock: product.stock,
      categoryId: product.categoryId ?? 0,
      image: product.image ?? "",
      description: product.description ?? "",
    });
    setMessage("");
    setError("");
  };

  const handleDelete = async (product: Product) => {
    if (!window.confirm(`Xóa sản phẩm "${product.name}"?`)) return;
    setError("");
    setMessage("");
    try {
      await deleteProduct(product.id);
      setMessage("Đã xóa sản phẩm.");
      await load();
    } catch (requestError: unknown) {
      setError(getErrorMessage(requestError));
    }
  };

  return (
    <section className="container account-content admin-products">
      <h1>Quản trị sản phẩm</h1>
      <form className="account-form admin-product-form" onSubmit={handleSubmit}>
        <h2>{editingId === null ? "Thêm sản phẩm" : `Sửa sản phẩm #${editingId}`}</h2>
        <label>
          Tên sản phẩm
          <input
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            minLength={2}
            maxLength={200}
            required
          />
        </label>
        <div className="admin-form-row">
          <label>
            Giá
            <input
              type="number"
              min={0}
              step={1}
              value={form.price}
              onChange={(event) =>
                setForm({ ...form, price: Number(event.target.value) })
              }
              required
            />
          </label>
          <label>
            Tồn kho
            <input
              type="number"
              min={0}
              step={1}
              value={form.stock}
              onChange={(event) =>
                setForm({ ...form, stock: Number(event.target.value) })
              }
              required
            />
          </label>
          <label>
            Danh mục
            <select
              value={form.categoryId}
              onChange={(event) =>
                setForm({ ...form, categoryId: Number(event.target.value) })
              }
              required
            >
              <option value={0} disabled>Chọn danh mục</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Đường dẫn ảnh
          <input
            type="url"
            value={form.image}
            onChange={(event) => setForm({ ...form, image: event.target.value })}
          />
        </label>
        <label>
          Mô tả
          <textarea
            rows={3}
            value={form.description}
            onChange={(event) =>
              setForm({ ...form, description: event.target.value })
            }
          />
        </label>
        {error && <p className="account-error" role="alert">{error}</p>}
        {message && <p className="account-success" role="status">{message}</p>}
        <div className="admin-form-actions">
          <button className="btn" type="submit" disabled={submitting}>
            {submitting
              ? "Đang lưu..."
              : editingId === null
                ? "Thêm sản phẩm"
                : "Lưu thay đổi"}
          </button>
          {editingId !== null && (
            <button className="secondary-btn" type="button" onClick={resetForm}>
              Hủy sửa
            </button>
          )}
        </div>
      </form>

      <h2 className="admin-list-title">Danh sách sản phẩm</h2>
      {loading ? (
        <p className="status">Đang tải sản phẩm...</p>
      ) : products.length === 0 ? (
        <p className="empty">Chưa có sản phẩm nào.</p>
      ) : (
        <div className="table-scroll">
          <table className="cart-table admin-product-table">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Danh mục</th>
                <th>Giá</th>
                <th>Tồn kho</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{formatPrice(product.price)}</td>
                  <td>{product.stock}</td>
                  <td>
                    <div className="admin-row-actions">
                      <button
                        className="secondary-btn"
                        type="button"
                        onClick={() => handleEdit(product)}
                      >
                        Sửa
                      </button>
                      <button
                        className="danger-btn"
                        type="button"
                        onClick={() => void handleDelete(product)}
                      >
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
