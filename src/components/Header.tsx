import { Link, NavLink } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart.ts";

export default function Header() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          Shop<span>Hihi</span>
        </Link>
        <nav className="nav">
          <NavLink to="/" end>
            Trang chủ
          </NavLink>
          <NavLink to="/about">Giới thiệu</NavLink>
          {user && <NavLink to="/my-orders">Đơn hàng của tôi</NavLink>}
          {user?.role === "admin" && (
            <NavLink to="/admin/products">Quản trị</NavLink>
          )}
        </nav>
        <div className="header-actions">
          {user ? (
            <>
              <span className="header-greeting">Chào, {user.fullName}</span>
              <Link to="/account/password" className="header-account-link">
                Đổi mật khẩu
              </Link>
              <button className="header-logout" type="button" onClick={logout}>
                Đăng xuất
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="header-account-link">Đăng nhập</Link>
              <Link to="/register" className="header-account-link">Đăng ký</Link>
            </>
          )}
          <Link to="/cart" className="cart-link">
            🛒 Giỏ hàng ({count})
          </Link>
        </div>
      </div>
    </header>
  );
}
