import { mockLogin, mockRegister, mockVerifyToken } from './mockData';
import { storage } from '../utils/storage';

export const authService = {
  // تسجيل الدخول
  async login(credentials) {
    try {
      const response = await mockLogin(credentials.email, credentials.password);
      const { access_token, user } = response;
      
      // حفظ التوكن وبيانات المستخدم
      await storage.setToken(access_token);
      await storage.setUser(user);
      
      return { access_token, user };
    } catch (error) {
      throw new Error(error.message || 'خطأ في تسجيل الدخول');
    }
  },

  // تسجيل حساب جديد
  async register(userData) {
    try {
      const response = await mockRegister(userData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'خطأ في التسجيل');
    }
  },

  // تسجيل الخروج
  async logout() {
    try {
      await storage.clearAll();
    } catch (error) {
      console.error('خطأ في تسجيل الخروج:', error);
    }
  },

  // التحقق من صحة التوكن
  async verifyToken() {
    try {
      const token = await storage.getToken();
      if (!token) return false;
      
      const isValid = await mockVerifyToken(token);
      return isValid;
    } catch (error) {
      console.error('خطأ في التحقق من التوكن:', error);
      return false;
    }
  },

  // الحصول على بيانات المستخدم المحفوظة
  async getCurrentUser() {
    try {
      return await storage.getUser();
    } catch (error) {
      console.error('خطأ في الحصول على بيانات المستخدم:', error);
      return null;
    }
  },

  // التحقق من حالة المصادقة
  async checkAuthStatus() {
    try {
      const hasAuth = await storage.hasAuthData();
      if (!hasAuth) {
        console.log('No auth data found');
        return false;
      }
      
      const isValid = await this.verifyToken();
      if (!isValid) {
        console.log('Token is invalid, logging out');
        await this.logout();
        return false;
      }
      
      console.log('Auth status is valid');
      return true;
    } catch (error) {
      console.error('خطأ في التحقق من حالة المصادقة:', error);
      return false;
    }
  },
};
