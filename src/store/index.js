import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authReducer from './authSlice';

// إعدادات Redux Persist
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth'], // حفظ فقط auth slice
};

// تطبيق persist على auth reducer
const persistedAuthReducer = persistReducer(persistConfig, authReducer);

// تكوين الـ store
export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

// إنشاء persistor
export const persistor = persistStore(store);

// أنواع البيانات للـ TypeScript (إذا تم استخدامه لاحقاً)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
