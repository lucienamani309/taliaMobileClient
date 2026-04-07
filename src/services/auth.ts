import { http } from './http';
import type { AuthResponse, LoginRequest, RegisterRequest } from '../types/auth';

// Mock implementation for Auth
export const authService = {
  async login(payload: LoginRequest): Promise<AuthResponse> {
    // Simulate network latency
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      token: 'mock_jwt_token',
      user: {
        id: 'usr_mock_1',
        phone: payload.phone,
        role: payload.role || 'client',
      },
    };
  },
  async register(payload: RegisterRequest): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      token: 'mock_jwt_token',
      user: {
        id: 'usr_mock_1',
        phone: payload.phone,
        role: payload.role || 'client',
      },
    };
  },
};


