export function normalizePhone(input: string) {
  return input.replace(/[^\d+]/g, '').trim();
}

export function validatePhone(phoneRaw: string): string | null {
  const phone = normalizePhone(phoneRaw);
  if (!phone) return 'Phone number is required';
  if (phone.length < 8) return 'Phone number seems too short';
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return null;
}

