import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/store';
import { checkAuthStatus } from './src/store/authSlice';
import LoginScreen from './src/screens/auth/LoginScreen';
import RegisterScreen from './src/screens/auth/RegisterScreen';
import PatientDashboard from './src/screens/patient/PatientDashboard';
import DoctorDashboard from './src/screens/doctor/DoctorDashboard';
import LoadingSpinner from './src/components/common/LoadingSpinner';
import { Colors } from './src/constants/colors';

const Stack = createStackNavigator();

// مكون للتحقق من حالة المصادقة
const AuthChecker = ({ children }) => {
  useEffect(() => {
    store.dispatch(checkAuthStatus());
  }, []);

  return children;
};

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingSpinner />} persistor={persistor}>
        <AuthChecker>
          <NavigationContainer>
            <StatusBar style="auto" backgroundColor={Colors.primary} />
            <Stack.Navigator
              initialRouteName="Login"
              screenOptions={{
                headerShown: false,
                cardStyle: { backgroundColor: Colors.background },
                gestureEnabled: true,
                gestureDirection: 'horizontal',
              }}
            >
              <Stack.Screen 
                name="Login" 
                component={LoginScreen}
                options={{
                  title: 'تسجيل الدخول',
                }}
              />
              <Stack.Screen 
                name="Register" 
                component={RegisterScreen}
                options={{
                  title: 'إنشاء حساب جديد',
                }}
              />
              <Stack.Screen 
                name="PatientDashboard" 
                component={PatientDashboard}
                options={{
                  title: 'لوحة المريض',
                  gestureEnabled: false, // منع العودة من لوحة التحكم
                }}
              />
              <Stack.Screen 
                name="DoctorDashboard" 
                component={DoctorDashboard}
                options={{
                  title: 'لوحة الطبيب',
                  gestureEnabled: false, // منع العودة من لوحة التحكم
                }}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </AuthChecker>
      </PersistGate>
    </Provider>
  );
};

export default App;
