import AsyncStorage from '@react-native-async-storage/async-storage';

// مفاتيح التخزين
const STORAGE_KEYS = {
  TOKEN: '@clinic_token',
  USER: '@clinic_user',
};

export const storage = {
  // حفظ التوكن
  async setToken(token) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, token);
    } catch (error) {
      console.error('خطأ في حفظ التوكن:', error);
    }
  },

  // قراءة التوكن
  async getToken() {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
    } catch (error) {
      console.error('خطأ في قراءة التوكن:', error);
      return null;
    }
  },

  // حذف التوكن
  async removeToken() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.TOKEN);
    } catch (error) {
      console.error('خطأ في حذف التوكن:', error);
    }
  },

  // حفظ بيانات المستخدم
  async setUser(user) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
      console.error('خطأ في حفظ بيانات المستخدم:', error);
    }
  },

  // قراءة بيانات المستخدم
  async getUser() {
    try {
      const user = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('خطأ في قراءة بيانات المستخدم:', error);
      return null;
    }
  },

  // حذف بيانات المستخدم
  async removeUser() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER);
    } catch (error) {
      console.error('خطأ في حذف بيانات المستخدم:', error);
    }
  },

  // مسح جميع البيانات
  async clearAll() {
    try {
      await AsyncStorage.multiRemove([STORAGE_KEYS.TOKEN, STORAGE_KEYS.USER]);
    } catch (error) {
      console.error('خطأ في مسح البيانات:', error);
    }
  },

  // التحقق من وجود بيانات مصادقة
  async hasAuthData() {
    try {
      const token = await this.getToken();
      const user = await this.getUser();
      return !!(token && user);
    } catch (error) {
      console.error('خطأ في التحقق من بيانات المصادقة:', error);
      return false;
    }
  },
};
