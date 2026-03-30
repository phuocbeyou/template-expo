import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

import { ENV } from '../config/env';

/**
 * Creates a configured Axios instance
 * You can manage Interceptors here to attach Tokens or handle global 401s
 */
const createAxiosInstance = (baseURL: string): AxiosInstance => {
  const instance = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });

  // Request Interceptor: Attach authentication tokens here
  instance.interceptors.request.use(
    async (config) => {
      // e.g. const token = await SecureStore.getItemAsync('access_token');
      // if (token && config.headers) config.headers.Authorization = `Bearer ${token}`;
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response Interceptor: Handle global errors (e.g., Token Expiry)
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      // Simply return the data (if your standard is ApiResponse<T>)
      return response;
    },
    async (error: AxiosError) => {
      // Global error checking like 401 Unauthorized handling
      if (error.response?.status === 401) {
        // Log out user
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

// ==========================================
// EXPORTING DOMAIN SPECIFIC CLIENTS
// ==========================================

// Domain 1: Main Application core feature API
export const coreApiClient = createAxiosInstance(ENV.API_URL);

// Domain 2: Separate Authentication API Server
export const authApiClient = createAxiosInstance(ENV.AUTH_API_URL);
