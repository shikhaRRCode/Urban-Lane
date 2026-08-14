import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;
// const API_URL = import.meta.env.VITE_API_Hosted_URL

//Instance creation
const api = axios.create({
  baseURL: API_URL,
});



// “Before sending every request, run this function first.”
// It acts like a checkpoint before the request goes to the backend.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  // 👉 “Before sending any request, attach token if available.”
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;