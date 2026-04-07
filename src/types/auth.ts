export type UserRole = 'client' | 'driver';

export type AuthUser = {
  id: string;
  phone: string;
  name?: string;
  role?: UserRole;
};

export type LoginRequest = {
  phone: string;
  password: string;
  role?: UserRole;
};

export type RegisterRequest = {
  phone: string;
  password: string;
  role?: UserRole;
};

export type AuthResponse = {
  token: string;
  user: AuthUser;
};

