import axios from "axios";

const API = axios.create({
  baseURL: "https://threat-intelligence-aggregator-non-ai-l5j0.onrender.com"
});

export default API;