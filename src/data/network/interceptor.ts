import { InternalAxiosRequestConfig } from "axios";
import { getSessionId } from "../sign-in/handleSessionId";
import { apiKey } from "./apiKey";

export function apiKeyInterceptor(config: InternalAxiosRequestConfig<any>) {
  config.params = {
    ...config.params,
    api_key: apiKey,
  };

  return config;
}

export async function sessionIdInterceptor(config: InternalAxiosRequestConfig<any>) {
  const sessionId = await getSessionId();
  if (sessionId) {
    config.params = {
      ...config.params,
      session_id: sessionId,
    };
  }

  return config;
}
