import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage.tsx";
import ProductDetailPage from "./pages/ProductDetailPage.tsx";
import CartPage from "./pages/CartPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import CheckoutPage from "./pages/CheckoutPage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";
import OrderSuccessPage from "./pages/OrderSuccessPage.tsx";
import ChangePasswordPage from "./pages/ChangePasswordPage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import MyOrdersPage from "./pages/MyOrdersPage.tsx";
import RegisterPage from "./pages/RegisterPage.tsx";
import AdminProductsPage from "./pages/admin/AdminProductsPage.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products/:id" element={<ProductDetailPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route
          path="checkout"
          element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>}
        />
        <Route
          path="orders/:id"
          element={<ProtectedRoute><OrderSuccessPage /></ProtectedRoute>}
        />
        <Route
          path="my-orders"
          element={<ProtectedRoute><MyOrdersPage /></ProtectedRoute>}
        />
        <Route
          path="account/password"
          element={<ProtectedRoute><ChangePasswordPage /></ProtectedRoute>}
        />
        <Route
          path="admin/products"
          element={
            <ProtectedRoute role="admin">
              <AdminProductsPage />
            </ProtectedRoute>
          }
        />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
