import axios from "axios";

const api = axios.create({
  baseURL: "https://gundem-teal.vercel.app/api/v1",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

const getAnonId = () => {
  let id = localStorage.getItem("anonId");

  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("anonId", id);
  }

  return id;
};

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  config.headers["X-Anon-Id"] = getAnonId();

  return config;
});

export default api;