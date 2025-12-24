/**
 * Form Validation Utilities
 * Reusable validation functions for forms
 */

// Email validation
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    return 'Email is required';
  }
  if (!regex.test(email)) {
    return 'Please enter a valid email address';
  }
  return '';
};

// Password validation
export const validatePassword = (password) => {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must contain at least one lowercase letter';
  }
  if (!/[0-9]/.test(password)) {
    return 'Password must contain at least one number';
  }
  return '';
};

// Name validation
export const validateName = (name, fieldName = 'Name') => {
  if (!name) {
    return `${fieldName} is required`;
  }
  if (name.length < 2) {
    return `${fieldName} must be at least 2 characters`;
  }
  if (name.length > 50) {
    return `${fieldName} must be less than 50 characters`;
  }
  if (!/^[a-zA-Z\s'-]+$/.test(name)) {
    return `${fieldName} can only contain letters, spaces, hyphens, and apostrophes`;
  }
  return '';
};

// Phone validation (South African format)
export const validatePhone = (phone) => {
  if (!phone) {
    return 'Phone number is required';
  }
  // Remove spaces, dashes, and parentheses
  const cleaned = phone.replace(/[\s\-\(\)]/g, '');
  // Check if it starts with + and has 11-15 digits, or just has 10 digits
  if (!/^(\+27|0)[0-9]{9}$/.test(cleaned) && !/^\+?[0-9]{10,15}$/.test(cleaned)) {
    return 'Please enter a valid phone number (e.g., +27 11 123 4567 or 011 123 4567)';
  }
  return '';
};

// URL validation
export const validateUrl = (url, isRequired = false) => {
  if (!url && !isRequired) {
    return '';
  }
  if (!url && isRequired) {
    return 'URL is required';
  }
  try {
    new URL(url);
    if (!/^https?:\/\/.+/.test(url)) {
      return 'URL must start with http:// or https://';
    }
    return '';
  } catch {
    return 'Please enter a valid URL';
  }
};

// Text length validation
export const validateTextLength = (text, minLength, maxLength, fieldName = 'This field') => {
  if (!text || text.trim().length === 0) {
    return `${fieldName} is required`;
  }
  if (text.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters`;
  }
  if (maxLength && text.length > maxLength) {
    return `${fieldName} must be less than ${maxLength} characters`;
  }
  return '';
};

// Registration number validation
export const validateRegistrationNumber = (regNumber) => {
  if (!regNumber) {
    return 'Registration number is required';
  }
  if (regNumber.length < 5) {
    return 'Registration number must be at least 5 characters';
  }
  return '';
};

// Year validation
export const validateYear = (year) => {
  if (!year) {
    return 'Year is required';
  }
  const yearNum = parseInt(year);
  const currentYear = new Date().getFullYear();
  if (isNaN(yearNum)) {
    return 'Please enter a valid year';
  }
  if (yearNum < 1900 || yearNum > currentYear) {
    return `Year must be between 1900 and ${currentYear}`;
  }
  return '';
};

// Postal code validation
export const validatePostalCode = (code, isRequired = false) => {
  if (!code && !isRequired) {
    return '';
  }
  if (!code && isRequired) {
    return 'Postal code is required';
  }
  if (!/^[0-9]{4}$/.test(code)) {
    return 'Postal code must be 4 digits';
  }
  return '';
};

// Password match validation
export const validatePasswordMatch = (password, confirmPassword) => {
  if (password !== confirmPassword) {
    return 'Passwords do not match';
  }
  return '';
};

// Required field validation
export const validateRequired = (value, fieldName = 'This field') => {
  if (!value || (typeof value === 'string' && value.trim().length === 0)) {
    return `${fieldName} is required`;
  }
  return '';
};

// Password strength checker
export const getPasswordStrength = (password) => {
  if (!password) return { strength: 0, label: 'None', color: 'gray' };

  let strength = 0;
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  if (strength <= 2) return { strength: 1, label: 'Weak', color: 'red' };
  if (strength <= 4) return { strength: 2, label: 'Medium', color: 'yellow' };
  return { strength: 3, label: 'Strong', color: 'green' }
  return '';
};

// Phone number validation
export const validatePhone = (phone) => {
  const regex = /^[\d\s\-\+\(\)]+$/;
  if (!phone) {
    return 'Phone number is required';
  }
  if (!regex.test(phone)) {
    return 'Please enter a valid phone number';
  }
  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 10) {
    return 'Phone number must be at least 10 digits';
  }
  return '';
};

// URL validation
export const validateURL = (url) => {
  try {
    new URL(url);
    return '';
  } catch (error) {
    return 'Please enter a valid URL';
  }
};

// Date validation
export const validateDate = (date, options = {}) => {
  const { minDate, maxDate, required = true } = options;

  if (!date) {
    return required ? 'Date is required' : '';
  }

  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return 'Please enter a valid date';
  }

  if (minDate && dateObj < new Date(minDate)) {
    return `Date must be after ${new Date(minDate).toLocaleDateString()}`;
  }

  if (maxDate && dateObj > new Date(maxDate)) {
    return `Date must be before ${new Date(maxDate).toLocaleDateString()}`;
  }

  return '';
};

// Number validation
export const validateNumber = (value, options = {}) => {
  const { min, max, required = true, integer = false } = options;

  if (value === '' || value === null || value === undefined) {
    return required ? 'This field is required' : '';
  }

  const num = Number(value);
  if (isNaN(num)) {
    return 'Please enter a valid number';
  }

  if (integer && !Number.isInteger(num)) {
    return 'Please enter a whole number';
  }

  if (min !== undefined && num < min) {
    return `Value must be at least ${min}`;
  }

  if (max !== undefined && num > max) {
    return `Value must be at most ${max}`;
  }

  return '';
};

// Required field validation
export const validateRequired = (value, fieldName = 'This field') => {
  if (value === '' || value === null || value === undefined) {
    return `${fieldName} is required`;
  }
  if (typeof value === 'string' && value.trim() === '') {
    return `${fieldName} is required`;
  }
  return '';
};

// Length validation
export const validateLength = (value, options = {}) => {
  const { min, max, fieldName = 'This field' } = options;

  if (!value) {
    return '';
  }

  const length = value.length;

  if (min !== undefined && length < min) {
    return `${fieldName} must be at least ${min} characters`;
  }

  if (max !== undefined && length > max) {
    return `${fieldName} must be at most ${max} characters`;
  }

  return '';
};

// Custom validation
export const validateCustom = (value, validatorFn, errorMessage) => {
  try {
    const isValid = validatorFn(value);
    return isValid ? '' : errorMessage;
  } catch (error) {
    return errorMessage;
  }
};

// File validation
export const validateFile = (file, options = {}) => {
  const {
    maxSize = 5 * 1024 * 1024, // 5MB default
    allowedTypes = [],
    required = false,
  } = options;

  if (!file) {
    return required ? 'File is required' : '';
  }

  if (maxSize && file.size > maxSize) {
    return `File size must be less than ${(maxSize / 1024 / 1024).toFixed(0)}MB`;
  }

  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    return `File type must be one of: ${allowedTypes.join(', ')}`;
  }

  return '';
};

// Combine multiple validators
export const validateField = (value, validators = []) => {
  for (const validator of validators) {
    const error = validator(value);
    if (error) {
      return error;
    }
  }
  return '';
};

// Validate entire form
export const validateForm = (values, schema) => {
  const errors = {};

  Object.keys(schema).forEach((field) => {
    const validators = schema[field];
    const error = validateField(values[field], validators);
    if (error) {
      errors[field] = error;
    }
  });

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
};

// Format validation helper
export const createValidator = (validationFn, errorMessage) => {
  return (value) => {
    try {
      return validationFn(value) ? '' : errorMessage;
    } catch (error) {
      return errorMessage;
    }
  };
};

export default {
  validateEmail,
  validatePassword,
  validateName,
  validatePhone,
  validateURL,
  validateDate,
  validateNumber,
  validateRequired,
  validateLength,
  validateCustom,
  validateFile,
  validateField,
  validateForm,
  createValidator,
};

