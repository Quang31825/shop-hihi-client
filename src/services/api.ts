import axios from "axios";

type ApiValidationError = {
  field: string;
  message: string;
};

type ApiErrorResponse = {
  message?: string;
  errors?: ApiValidationError[];
};

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
  timeout: 10000,
});

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const data = error.response?.data;
    if (data?.errors?.length) {
      return data.errors.map((item) => item.message).join("; ");
    }
    if (data?.message) return data.message;
    if (error.code === "ERR_NETWORK") {
      return "Không kết nối được máy chủ. Back-end đã chạy chưa?";
    }
    return error.message;
  }
  return "Đã có lỗi xảy ra";
}
