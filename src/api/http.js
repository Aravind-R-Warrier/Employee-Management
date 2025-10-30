import axios from "axios";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://10.1.10.83:8008",
  withCredentials: false, // set true only if backend sends cookies
});

// Optional: basic logging for debugging (remove in production)
http.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API Error:", err?.response?.data || err.message);
    return Promise.reject(err);
  }
);

export default http;
