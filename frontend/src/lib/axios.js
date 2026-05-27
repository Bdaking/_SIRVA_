import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true, // Important for cookies - this automatically sends HTTP-only cookies
});

// No need to add token to headers - cookies are sent automatically
export default axiosInstance;
