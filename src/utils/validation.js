export function validateRequired(value) {
  if (!value || value.trim() === '') {
    return 'This field is required';
  }
  return null;
}

export function validateEmail(value) {
  const requiredError = validateRequired(value);
  if (requiredError) return requiredError;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value.trim())) {
    return 'Please enter a valid email address';
  }
  return null;
}

export function validatePasswordMatch(password, confirm) {
  if (password !== confirm) {
    return 'Passwords do not match';
  }
  return null;
}

export function validateContactForm(data) {
  const errors = {};
  const fullNameError = validateRequired(data.fullName);
  if (fullNameError) errors.fullName = fullNameError;
  const emailError = validateEmail(data.email);
  if (emailError) errors.email = emailError;
  const subjectError = validateRequired(data.subject);
  if (subjectError) errors.subject = subjectError;
  const messageError = validateRequired(data.message);
  if (messageError) errors.message = messageError;
  return errors;
}
