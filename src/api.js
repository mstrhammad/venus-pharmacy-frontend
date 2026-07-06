import axios from "axios";

const api = axios.create({
  baseURL: "https://venus-pharmacy-api.bonto.run",
});

export default api;
