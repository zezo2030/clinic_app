import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider, useSelector, useDispatch } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/store';
import { checkAuthStatus } from './src/store/authSlice';
import LoginScreen from './src/screens/auth/LoginScreen';
import RegisterScreen from './src/screens/auth/RegisterScreen';
import PatientBottomTabs from './src/navigation/PatientBottomTabs';
import DoctorDashboard from './src/screens/doctor/DoctorDashboard';
import SettingsScreen from './src/screens/settings/SettingsScreen';
import LoadingSpinner from './src/components/common/LoadingSpinner';
import { Colors } from './src/constants/colors';
import { LanguageProvider } from './src/contexts/LanguageContext';
import './src/i18n';

const Stack = createStackNavigator();

// مكون للتحقق من حالة المصادقة والتنقل
const AppNavigator = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, isLoading, user } = useSelector((state) => state.auth);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        await dispatch(checkAuthStatus()).unwrap();
      } catch (error) {
        console.log('Auth check failed:', error);
      } finally {
        setIsInitialized(true);
      }
    };

    initializeAuth();
  }, [dispatch]);

  // عرض شاشة التحميل أثناء التحقق من المصادقة
  if (!isInitialized || isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <NavigationContainer>
      <StatusBar style="auto" backgroundColor={Colors.primary} />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: Colors.background },
          gestureEnabled: true,
          gestureDirection: 'horizontal',
        }}
      >
        {isAuthenticated ? (
          // المستخدم مسجل الدخول - عرض لوحة التحكم المناسبة
          user?.role === 'DOCTOR' ? (
            <Stack.Screen 
              name="DoctorDashboard" 
              component={DoctorDashboard}
              options={{
                gestureEnabled: false,
              }}
            />
          ) : (
            <Stack.Screen 
              name="PatientDashboard" 
              component={PatientBottomTabs}
              options={{
                gestureEnabled: false,
              }}
            />
          )
        ) : (
          // المستخدم غير مسجل الدخول - عرض شاشات المصادقة
          <>
            <Stack.Screen 
              name="Login" 
              component={LoginScreen}
            />
            <Stack.Screen 
              name="Register" 
              component={RegisterScreen}
            />
          </>
        )}
        
        {/* شاشة الإعدادات متاحة دائماً */}
        <Stack.Screen 
          name="Settings" 
          component={SettingsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const App = () => {
  return (
    <LanguageProvider>
      <Provider store={store}>
        <PersistGate loading={<LoadingSpinner />} persistor={persistor}>
          <AppNavigator />
        </PersistGate>
      </Provider>
    </LanguageProvider>
  );
};

export default App;
