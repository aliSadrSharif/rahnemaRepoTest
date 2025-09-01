import axios from "axios";
import { API_URL } from "@/Config/Api_url";
// import { useNavigate } from "react-router-dom";
// const navigate = useNavigate();
export const myAxios = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});
myAxios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// myAxios.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       console.warn("Unauthorized, redirecting to login...");
//       // navigate("/");
//     }
//     const message = error.response?.data?.message || "Unexpected error";
//     return Promise.reject(new Error(message));
//   }
// );
