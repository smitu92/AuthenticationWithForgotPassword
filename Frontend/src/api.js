// src/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:2000", // Change if backend is hosted elsewhere
});

export default API;
