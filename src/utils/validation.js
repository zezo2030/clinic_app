// وظائف التحقق من البيانات
import i18n from '../i18n';

// التحقق من البريد الإلكتروني
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !email.trim()) {
    return i18n.t('validation.emailRequired');
  }
  if (!emailRegex.test(email)) {
    return i18n.t('validation.emailInvalid');
  }
  return null;
};

// التحقق من كلمة المرور
export const validatePassword = (password) => {
  if (!password || !password.trim()) {
    return i18n.t('validation.passwordRequired');
  }
  if (password.length < 6) {
    return i18n.t('validation.passwordMinLength');
  }
  return null;
};

// التحقق من الاسم
export const validateName = (name) => {
  if (!name || !name.trim()) {
    return i18n.t('validation.nameRequired');
  }
  if (name.trim().length < 2) {
    return i18n.t('validation.nameMinLength');
  }
  return null;
};

// التحقق من رقم الهاتف
export const validatePhone = (phone) => {
  const phoneRegex = /^\+?[0-9]{6,15}$/;
  if (!phone || !phone.trim()) {
    return i18n.t('validation.phoneRequired');
  }
  if (!phoneRegex.test(phone)) {
    return i18n.t('validation.phoneInvalid');
  }
  return null;
};

// التحقق من تأكيد كلمة المرور
export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword || !confirmPassword.trim()) {
    return i18n.t('validation.confirmPasswordRequired');
  }
  if (password !== confirmPassword) {
    return i18n.t('validation.passwordsNotMatch');
  }
  return null;
};

// التحقق من بيانات تسجيل الدخول
export const validateLoginForm = (email, password) => {
  const errors = {};
  
  const emailError = validateEmail(email);
  if (emailError) errors.email = emailError;
  
  const passwordError = validatePassword(password);
  if (passwordError) errors.password = passwordError;
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// التحقق من بيانات التسجيل
export const validateRegisterForm = (formData) => {
  const errors = {};
  
  const nameError = validateName(formData.name);
  if (nameError) errors.name = nameError;
  
  const emailError = validateEmail(formData.email);
  if (emailError) errors.email = emailError;
  
  const phoneError = validatePhone(formData.phone);
  if (phoneError) errors.phone = phoneError;
  
  const passwordError = validatePassword(formData.password);
  if (passwordError) errors.password = passwordError;
  
  const confirmPasswordError = validateConfirmPassword(formData.password, formData.confirmPassword);
  if (confirmPasswordError) errors.confirmPassword = confirmPasswordError;
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
