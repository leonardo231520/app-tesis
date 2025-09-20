// src/services/api.ts
import axios from "axios";

const api = axios.create({
  baseURL: "https://backend-api-users.onrender.com", // O la URL de tu servidor si está desplegado
});

export default api;