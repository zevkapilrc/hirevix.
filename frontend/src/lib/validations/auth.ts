// ═══════════════════════════════════════════════════════════════
// Auth Validations - Native TypeScript validation helpers
// Lightweight, fast, zero-dependency validation logic.
// ═══════════════════════════════════════════════════════════════

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  phone?: string;
  password: string;
  confirmPassword?: string;
}

export interface ResetPasswordInput {
  email: string;
}

export function validateLoginInput(input: LoginInput): { valid: boolean; errors: Partial<Record<keyof LoginInput, string>> } {
  const errors: Partial<Record<keyof LoginInput, string>> = {};
  if (!input.email || !input.email.includes("@")) {
    errors.email = "Invalid email address";
  }
  if (!input.password || input.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateRegisterInput(input: RegisterInput): { valid: boolean; errors: Partial<Record<keyof RegisterInput, string>> } {
  const errors: Partial<Record<keyof RegisterInput, string>> = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!input.email || !input.email.includes("@")) {
    errors.email = "Invalid email address";
  }
  if (!input.password || input.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }
  if (input.confirmPassword && input.password !== input.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
