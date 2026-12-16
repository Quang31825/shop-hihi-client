# Shop Hihi - Giao diện cửa hàng

Giao diện React và TypeScript lấy sản phẩm, danh mục và đơn hàng từ API
Express. Dữ liệu được lưu trong Supabase PostgreSQL; khóa Supabase bí mật chỉ
được cấu hình ở máy chủ.

## Chạy trên máy cá nhân

1. Sao chép `.env.example` thành `.env` và đặt `VITE_API_URL`, thường là
   `http://localhost:4000/api`.
2. Trong thư mục `shop-hihi-server`, cấu hình `CLIENT_URL` là
   `http://localhost:5173`, điền thông tin Supabase và `JWT_SECRET`.
3. Cài gói và chạy giao diện:

   ```powershell
   npm install
   npm run dev
   ```

## Tài khoản

- Đăng ký và đăng nhập tại `/register` và `/login`.
- Sau khi tải lại trang, giao diện kiểm tra token bằng `/api/auth/me`.
- Thanh toán, xem đơn cá nhân và đổi mật khẩu yêu cầu đăng nhập.
- Trang `/admin/products` yêu cầu tài khoản quản trị; tạo tài khoản này bằng
  lệnh máy chủ `npm run create-admin`.
- Token được tự động gắn vào request. Khi máy chủ trả 401, token bị xóa và
  người dùng được yêu cầu đăng nhập lại.

Không đặt khóa Supabase bí mật trong biến môi trường của giao diện.
