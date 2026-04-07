import { useMutation } from '@tanstack/react-query';
import { authService } from '../services/auth';
import type { LoginRequest, RegisterRequest } from '../types/auth';
import { authStore } from '../store/authStore';

export function useLoginMutation() {
  const setSession = authStore((s) => s.setSession);
  return useMutation({
    mutationFn: (payload: LoginRequest) => authService.login(payload),
    onSuccess: async (data) => {
      await setSession(data.token, data.user);
    },
  });
}

export function useRegisterMutation() {
  const setSession = authStore((s) => s.setSession);
  return useMutation({
    mutationFn: (payload: RegisterRequest) => authService.register(payload),
    onSuccess: async (data) => {
      await setSession(data.token, data.user);
    },
  });
}

