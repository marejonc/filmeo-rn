import axios from "axios";
import { baseUrl } from "./apiConfig";
import { apiKeyInterceptor } from "./interceptor";

const unauthenticatedApiClient = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

unauthenticatedApiClient.interceptors.request.use((request) => {
  // console.log("[unauthenticatedApiClient] Starting request", JSON.stringify(request, null, 2));
  return request;
});

unauthenticatedApiClient.interceptors.request.use(apiKeyInterceptor);

unauthenticatedApiClient.interceptors.response.use((response) => {
  // console.log("[unauthenticatedApiClient] Response:", JSON.stringify(response, null, 2));
  return response;
});

export default unauthenticatedApiClient;
