import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

export interface ApiError {
  message: string;
  status: number | null;
  code?: string;
  details?: unknown;
}

let accessToken: string | null = null;

export function setApiAccessToken(token: string | null) {
  accessToken = token;
}

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (
    error: AxiosError<{ message?: string; code?: string; details?: unknown }>,
  ) => {
    const normalizedError: ApiError = {
      message:
        error.response?.data?.message ??
        error.message ??
        "An unexpected error occurred.",
      status: error.response?.status ?? null,
      code: error.response?.data?.code,
      details: error.response?.data?.details,
    };
    return Promise.reject(normalizedError);
  },
);
