/**
 * Validates a 10-digit phone number.
 * @param {string} phone 
 * @returns {boolean}
 */
export const validatePhone = (phone) => {
  const re = /^\d{10}$/;
  return re.test(phone);
};

/**
 * Validates a 6-digit numeric code.
 * @param {string} code 
 * @returns {boolean}
 */
export const validateCode = (code) => {
  const re = /^\d{6}$/;
  return re.test(code);
};

/**
 * Validates a file for type (PDF/DOCX) and size (< 5MB).
 * @param {File} file 
 * @returns {{isValid: boolean, error: string|null}}
 */
export const validateFile = (file) => {
  if (!file) {
    return { isValid: false, error: "No file selected." };
  }

  const validTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  if (!validTypes.includes(file.type)) {
    return { isValid: false, error: "Invalid file format. Please upload PDF or DOCX only." };
  }

  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    return { isValid: false, error: "File size exceeds 5MB limit." };
  }

  return { isValid: true, error: null };
};
