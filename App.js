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
import SettingsScreen from './src/screens/settings/SettingsScreen';
import LoadingSpinner from './src/components/common/LoadingSpinner';
import { Colors } from './src/constants/colors';
import { LanguageProvider } from './src/contexts/LanguageContext';
import './src/i18n';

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
    <LanguageProvider>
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
                />
                <Stack.Screen 
                  name="Register" 
                  component={RegisterScreen}
                />
                <Stack.Screen 
                  name="PatientDashboard" 
                  component={PatientDashboard}
                  options={{
                    gestureEnabled: false, // منع العودة من لوحة التحكم
                  }}
                />
                <Stack.Screen 
                  name="DoctorDashboard" 
                  component={DoctorDashboard}
                  options={{
                    gestureEnabled: false, // منع العودة من لوحة التحكم
                  }}
                />
                <Stack.Screen 
                  name="Settings" 
                  component={SettingsScreen}
                />
              </Stack.Navigator>
            </NavigationContainer>
          </AuthChecker>
        </PersistGate>
      </Provider>
    </LanguageProvider>
  );
};

export default App;
