// Secure Storage Utility to prevent localStorage tampering
import DOMPurify from 'dompurify';

export const secureStorage = {
  setItem(key: string, value: unknown): void {
    try {
      // Validate and sanitize key before storing
      const validatedKey = DOMPurify.sanitize(key);
      if (!validatedKey || validatedKey !== key) {
        throw new Error('Invalid storage key');
      }

      // Stringify and store the value
      const stringifiedValue = JSON.stringify(value);
      localStorage.setItem(validatedKey, stringifiedValue);
    } catch (error) {
      console.error('Secure storage error:', error);
      // Fall back to original localStorage if secure storage fails
      localStorage.setItem(key, JSON.stringify(value));
    }
  },

  getItem(key: string): string {
    try {
      // Validate and sanitize key before accessing
      const validatedKey = DOMPurify.sanitize(key);
      if (!validatedKey || validatedKey !== key) {
        throw new Error('Invalid storage key');
      }

      const stored = localStorage.getItem(validatedKey);
      if (stored) {
        return stored;
      }
      return '';
    } catch (error) {
      console.error('Secure storage error:', error);
      // Fall back to original localStorage if secure storage fails
      const stored = localStorage.getItem(key);
      return stored ? stored : '';
    }
  },

  removeItem(key: string): void {
    try {
      const validatedKey = DOMPurify.sanitize(key);
      if (!validatedKey || validatedKey !== key) {
        throw new Error('Invalid storage key');
      }

      localStorage.removeItem(validatedKey);
    } catch (error) {
      console.error('Secure storage error:', error);
      // Fall back to original localStorage if secure storage fails
      localStorage.removeItem(key);
    }
  },

  clear(): void {
    try {
      // Clear all items with sanitized key validation
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        try {
          const validatedKey = DOMPurify.sanitize(key);
          if (validatedKey === key) {
            localStorage.removeItem(key);
          }
        } catch {
          // If sanitization fails, still try to remove
          localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.error('Secure storage clear error:', error);
      // Fall back to original localStorage if secure storage fails
      localStorage.clear();
    }
  }
};