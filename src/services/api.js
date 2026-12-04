import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// A 401 from a protected endpoint invalidates the local login session.
// The login request itself is handled by Login.jsx and displays its own error.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config?.url?.endsWith("/auth/login")) {
      localStorage.removeItem("access_token");
      window.dispatchEvent(new Event("auth:unauthorized"));
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (username, password) => {
    const formData = new URLSearchParams();
    formData.append("username", username);
    formData.append("password", password);

    return api.post("/api/v1/auth/login", formData, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
  },
  getCurrentUser: () => api.get("/api/v1/auth/me"),
};

export const employeeAPI = {
  list: (params) => api.get("/api/v1/employees", { params }),
  getById: (id) => api.get(`/api/v1/employees/${id}`),
  create: (data) => api.post("/api/v1/employees", data),
  update: (id, data) => api.put(`/api/v1/employees/${id}`, data),
  patch: (id, data) => api.patch(`/api/v1/employees/${id}`, data),
  remove: (id) => api.delete(`/api/v1/employees/${id}`),
};

export function getApiErrorMessage(error) {
  const data = error?.response?.data;

  if (typeof data?.message === "string") return data.message;
  if (typeof data?.detail === "string") return data.detail;

  if (Array.isArray(data?.details) && data.details.length) {
    return data.details.map((item) => `${item.field}: ${item.message}`).join("; ");
  }

  if (error?.code === "ERR_NETWORK") {
    return "Cannot reach the API. Check that FastAPI is running and the VITE_API_BASE_URL is correct. Also verify CORS.";
  }

  return error?.message || "Something went wrong. Please try again.";
}

export default api;