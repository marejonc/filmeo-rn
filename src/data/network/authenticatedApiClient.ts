import axios from "axios";
import { baseUrl } from "./apiConfig";
import { apiKeyInterceptor, sessionIdInterceptor } from "./interceptor";

const authenticatedApiClient = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

authenticatedApiClient.interceptors.request.use((request) => {
  // console.log("[authenticatedApiClient] Starting request", JSON.stringify(request, null, 2));
  return request;
});

authenticatedApiClient.interceptors.request.use(apiKeyInterceptor);

authenticatedApiClient.interceptors.request.use(sessionIdInterceptor);

authenticatedApiClient.interceptors.response.use((response) => {
  // console.log("[authenticatedApiClient] Response:", JSON.stringify(response, null, 2));
  return response;
});

export default authenticatedApiClient;
