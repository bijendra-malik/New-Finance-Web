import axios from "axios";
import { API_BASE_URL, API_DEFAULT_HEADERS } from "./apiConfig";

const eligibilityHttp = axios.create({
  baseURL: API_BASE_URL,
  headers: { ...API_DEFAULT_HEADERS },
});

export default eligibilityHttp;
