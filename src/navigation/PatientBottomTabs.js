import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Stethoscope, Calendar, User } from 'lucide-react-native';
import { Colors, FontSizes } from '../constants/colors';
import { useAppTranslation } from '../hooks/useTranslation';
import HomeScreen from '../screens/patient/HomeScreen';
import DepartmentsScreen from '../screens/patient/DepartmentsScreen';
import AppointmentsScreen from '../screens/patient/AppointmentsScreen';
import ProfileScreen from '../screens/patient/ProfileScreen';
import { getUpcomingAppointments } from '../services/patientMockData';

const Tab = createBottomTabNavigator();

const PatientBottomTabs = () => {
  const { t } = useAppTranslation();
  const upcomingAppointments = getUpcomingAppointments();
  const pendingCount = upcomingAppointments.filter(apt => apt.status === 'PENDING_CONFIRM').length;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let IconComponent;
          const iconSize = size || 24;

          switch (route.name) {
            case 'Home':
              IconComponent = Home;
              break;
            case 'Departments':
              IconComponent = Stethoscope;
              break;
            case 'Appointments':
              IconComponent = Calendar;
              break;
            case 'Profile':
              IconComponent = User;
              break;
            default:
              IconComponent = Home;
          }

          return <IconComponent size={iconSize} color={color} strokeWidth={focused ? 2.5 : 2} />;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.text.secondary,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 20,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: FontSizes.xs,
          fontWeight: '500',
          marginTop: 4,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: t('patient.home'),
        }}
      />
      <Tab.Screen
        name="Departments"
        component={DepartmentsScreen}
        options={{
          tabBarLabel: t('patient.departments'),
        }}
      />
      <Tab.Screen
        name="Appointments"
        component={AppointmentsScreen}
        options={{
          tabBarLabel: t('patient.appointments'),
          tabBarBadge: pendingCount > 0 ? pendingCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: Colors.warning,
            color: Colors.text.inverse,
            fontSize: FontSizes.xs,
            fontWeight: 'bold',
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: t('patient.profile'),
        }}
      />
    </Tab.Navigator>
  );
};

export default PatientBottomTabs;
