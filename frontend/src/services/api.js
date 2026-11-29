// src/services/api.js
import axios from "axios";

const apiBaseUrl =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: apiBaseUrl,
});

const apiRootUrl = new URL(apiBaseUrl);
apiRootUrl.pathname = apiRootUrl.pathname.replace(/\/api\/?$/, "") || "/";
apiRootUrl.search = "";
apiRootUrl.hash = "";

export const warmApi = () => axios.get(apiRootUrl.toString());

export default api;
