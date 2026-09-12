import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/v1/"
});

function isTokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && !isTokenExpired(token)) {
    config.headers.Authorization = `Bearer ${token}`;
  } else if (token) {
    localStorage.removeItem("token");
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      const token = localStorage.getItem("token");
      if (token) {
        localStorage.removeItem("token");
      }
      originalRequest._retry = true;
      delete originalRequest.headers.Authorization;
      return api(originalRequest);
    }

    if (
      error.response?.status === 403 &&
      error.response?.data?.error?.includes("Licença expirada")
    ) {
      const licenca = localStorage.getItem("licenca");
      if (licenca) {
        localStorage.removeItem("licenca");
      }
      window.location.href = "/licenca-expirada";
    }

    return Promise.reject(error);
  }
);

export default api;
