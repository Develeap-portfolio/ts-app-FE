interface ValidationResult {
  valid: boolean;
  message: string;
}

export function validateName(value: string): ValidationResult {
  if (!value || value.trim() === '') {
    return { valid: false, message: 'Name is required' };
  }
  
  if (value.length < 2) {
    return { valid: false, message: 'Name must be at least 2 characters' };
  }
  
  if (value.length > 50) {
    return { valid: false, message: 'Name must be less than 50 characters' };
  }
  
  return { valid: true, message: '' };
}

export function validateAge(value: number): ValidationResult {
  if (isNaN(value)) {
    return { valid: false, message: 'Age must be a number' };
  }
  
  if (value < 0) {
    return { valid: false, message: 'Age cannot be negative' };
  }
  
  if (value > 120) {
    return { valid: false, message: 'Age must be less than 120' };
  }
  
  return { valid: true, message: '' };
}

export function validateEmail(value: string): ValidationResult {
  if (!value || value.trim() === '') {
    return { valid: false, message: 'Email is required' };
  }
  
  // Simple email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) {
    return { valid: false, message: 'Please enter a valid email address' };
  }
  
  return { valid: true, message: '' };
}
