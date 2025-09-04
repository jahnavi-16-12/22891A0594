// Validation utilities for URL shortener

export const validation = {
  // Validate URL format
  isValidUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  // Validate email format
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Validate required fields
  validateRequiredFields(fields, data) {
    const missingFields = [];
    
    fields.forEach(field => {
      if (!data[field] || data[field].trim() === '') {
        missingFields.push(field);
      }
    });
    
    return {
      isValid: missingFields.length === 0,
      missingFields
    };
  },

  // Sanitize input
  sanitizeInput(input) {
    if (typeof input !== 'string') return input;
    
    return input
      .trim()
      .replace(/[<>]/g, '') // Remove potential HTML tags
      .substring(0, 1000); // Limit length
  },

  // Validate roll number format (assuming alphanumeric)
  isValidRollNumber(rollNumber) {
    const rollNumberRegex = /^[A-Za-z0-9]+$/;
    return rollNumberRegex.test(rollNumber) && rollNumber.length >= 3;
  },

  // Validate access code format
  isValidAccessCode(accessCode) {
    return accessCode && accessCode.length >= 6;
  }
};

export default validation;
