import axios from 'axios';
import { ENV } from '../constants/env';
import { authStore } from '../store/authStore';

export const http = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 15_000,
});

http.interceptors.request.use((config) => {
  const token = authStore.getState().token;
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

