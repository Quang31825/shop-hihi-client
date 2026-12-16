import axios from "axios";

type ApiValidationError = {
  field: string;
  message: string;
};

type ApiErrorResponse = {
  message?: string;
  errors?: ApiValidationError[];
};

export const TOKEN_KEY = "shop-hihi-token";
export const SESSION_EXPIRED_EVENT = "shop-hihi:session-expired";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      !/\/auth\/(login|register)$/.test(error.config?.url ?? "") &&
      typeof window !== "undefined" &&
      localStorage.getItem(TOKEN_KEY)
    ) {
      localStorage.removeItem(TOKEN_KEY);
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
    }
    return Promise.reject(error);
  },
);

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
