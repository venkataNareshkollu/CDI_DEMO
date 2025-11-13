import axios from "axios";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  timeout: 15000,
});

client.interceptors.request.use((config) => {
  // later we can add token auth here
  return config;
});

client.interceptors.response.use(
  (res) => res,
  (err) => {
    console.error("API error:", err.response?.data || err.message);
    return Promise.reject(err);
  }
);

export default client;
