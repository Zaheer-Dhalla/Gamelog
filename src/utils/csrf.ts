// CSRF Protection Utilities
export const generateCSRFToken = (): string => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

export const getCSRFToken = (): string | null => {
  return localStorage.getItem('csrf_token') || null;
};

export const setCSRFToken = (token: string): void => {
  localStorage.setItem('csrf_token', token);
};

// Initialize CSRF token on app start
if (typeof window !== 'undefined') {
  let token = getCSRFToken();
  if (!token) {
    token = generateCSRFToken();
    setCSRFToken(token);
  }
}

// Validate CSRF token for API calls
export const validateCSRFToken = (token: string): boolean => {
  const storedToken = getCSRFToken();
  return token === storedToken;
};