
import axios from "axios";

const api = axios.create({
  baseURL: "https://urbanleather-production.up.railway.app",
  headers: {
    "Content-Type": "application/json",
  },
});

// INTERCEPTOR REQUEST JWT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token && token !== "null" && token !== "undefined") {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// INTERCEPTOR RESPONSE
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("isLogged");
      localStorage.removeItem("role");
    }

    return Promise.reject(error);
  }
);

export default api;
