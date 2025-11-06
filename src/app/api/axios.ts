import AppConfig from "../config/appConfig";
import axios, { type AxiosInstance } from "axios";

const BASE_URL = AppConfig.BASE_URL;

const API: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
