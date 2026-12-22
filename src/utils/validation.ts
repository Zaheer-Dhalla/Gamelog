// Input Validation Utilities
import DOMPurify from 'dompurify';

export const validators = {
  username: (input: string): { isValid: boolean; error?: string } => {
    const sanitized = DOMPurify.sanitize(input);
    if (sanitized !== input) {
      return { isValid: false, error: 'Invalid characters in username' };
    }
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(input)) {
      return { isValid: false, error: 'Username must be 3-20 characters and contain only letters, numbers, and underscores' };
    }
    return { isValid: true };
  },

  email: (input: string): { isValid: boolean; error?: string } => {
    const sanitized = DOMPurify.sanitize(input);
    if (sanitized !== input) {
      return { isValid: false, error: 'Invalid characters in email' };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input)) {
      return { isValid: false, error: 'Please enter a valid email address' };
    }
    return { isValid: true };
  },

  password: (input: string): { isValid: boolean; error?: string } => {
    if (input.length < 8) {
      return { isValid: false, error: 'Password must be at least 8 characters' };
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(input)) {
      return { isValid: false, error: 'Password must contain uppercase, lowercase, and numbers' };
    }
    return { isValid: true };
  },

  passwordMatch: (password1: string, password2: string): { isValid: boolean; error?: string } => {
    if (password1 !== password2) {
      return { isValid: false, error: 'Passwords do not match' };
    }
    return { isValid: true };
  }
};

// Sanitize all user inputs
export const sanitizeInput = (input: string): string => {
  return DOMPurify.sanitize(input);
};