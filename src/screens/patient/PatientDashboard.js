import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AuthButton from '../../components/auth/AuthButton';
import { logout } from '../../store/authSlice';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/colors';
import { useAppTranslation } from '../../hooks/useTranslation';

const PatientDashboard = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { user } = useSelector((state) => state.auth);
  const { t } = useAppTranslation();

  const handleLogout = () => {
    Alert.alert(
      t('patient.logout'),
      t('patient.logoutConfirm'),
      [
        {
          text: t('patient.cancel'),
          style: 'cancel',
        },
        {
          text: t('patient.logout'),
          style: 'destructive',
          onPress: () => {
            dispatch(logout());
            navigation.navigate('Login');
          },
        },
      ]
    );
  };

  const quickActions = [
    {
      id: 'book-appointment',
      title: t('patient.bookAppointment'),
      icon: 'event',
      color: Colors.primary,
      onPress: () => Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage')),
    },
    {
      id: 'my-appointments',
      title: t('patient.myAppointments'),
      icon: 'schedule',
      color: Colors.info,
      onPress: () => Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage')),
    },
    {
      id: 'medical-record',
      title: t('patient.medicalRecord'),
      icon: 'folder',
      color: Colors.success,
      onPress: () => Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage')),
    },
    {
      id: 'prescriptions',
      title: t('patient.prescriptions'),
      icon: 'description',
      color: Colors.warning,
      onPress: () => Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage')),
    },
  ];

  const upcomingAppointments = [
    {
      id: '1',
      doctor: 'د. فاطمة علي',
      specialization: 'أمراض القلب',
      date: '2024-01-30',
      time: '10:00',
      status: 'confirmed',
    },
    {
      id: '2',
      doctor: 'د. محمد حسن',
      specialization: 'طب الأطفال',
      date: '2024-02-05',
      time: '14:30',
      status: 'pending',
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return Colors.success;
      case 'pending':
        return Colors.warning;
      case 'cancelled':
        return Colors.error;
      default:
        return Colors.text.secondary;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'confirmed':
        return t('patient.confirmed');
      case 'pending':
        return t('patient.pending');
      case 'cancelled':
        return t('patient.cancelled');
      default:
        return status;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={Colors.gradients.primary}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.userInfo}>
            <Text style={styles.welcomeText}>{t('patient.welcome')}</Text>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userRole}>{t('patient.role')}</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity 
              onPress={() => navigation.navigate('Settings')} 
              style={styles.settingsButton}
            >
              <MaterialIcons name="settings" size={24} color={Colors.text.inverse} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
              <MaterialIcons name="logout" size={24} color={Colors.text.inverse} />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('patient.quickActions')}</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.quickActionCard}
              onPress={action.onPress}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: action.color }]}>
                <MaterialIcons name={action.icon} size={24} color={Colors.text.inverse} />
              </View>
              <Text style={styles.quickActionText}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Upcoming Appointments */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('patient.upcomingAppointments')}</Text>
        {upcomingAppointments.length > 0 ? (
          upcomingAppointments.map((appointment) => (
            <View key={appointment.id} style={styles.appointmentCard}>
              <View style={styles.appointmentInfo}>
                <Text style={styles.doctorName}>{appointment.doctor}</Text>
                <Text style={styles.specialization}>{appointment.specialization}</Text>
                <Text style={styles.appointmentDate}>
                  {appointment.date} - {appointment.time}
                </Text>
              </View>
              <View style={[
                styles.statusBadge,
                { backgroundColor: getStatusColor(appointment.status) + '20' }
              ]}>
                <Text style={[
                  styles.statusText,
                  { color: getStatusColor(appointment.status) }
                ]}>
                  {getStatusText(appointment.status)}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <MaterialIcons name="event" size={48} color={Colors.text.disabled} />
            <Text style={styles.emptyStateText}>{t('patient.noUpcomingAppointments')}</Text>
          </View>
        )}
      </View>

      {/* User Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('patient.accountInfo')}</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <MaterialIcons name="email" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{user?.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="phone" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{user?.phone}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
  },
  welcomeText: {
    fontSize: FontSizes.md,
    color: Colors.text.inverse,
    opacity: 0.8,
  },
  userName: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: Colors.text.inverse,
    marginVertical: Spacing.xs,
  },
  userRole: {
    fontSize: FontSizes.sm,
    color: Colors.text.inverse,
    opacity: 0.8,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingsButton: {
    padding: Spacing.sm,
    marginEnd: Spacing.sm,
  },
  section: {
    padding: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  quickActionText: {
    fontSize: FontSizes.sm,
    color: Colors.text.primary,
    textAlign: 'center',
    fontWeight: '500',
  },
  appointmentCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  appointmentInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: FontSizes.md,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  specialization: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    marginVertical: Spacing.xs,
  },
  appointmentDate: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  statusText: {
    fontSize: FontSizes.xs,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  emptyStateText: {
    fontSize: FontSizes.md,
    color: Colors.text.disabled,
    marginTop: Spacing.sm,
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  infoText: {
    fontSize: FontSizes.md,
    color: Colors.text.primary,
    marginStart: Spacing.sm,
  },
});

export default PatientDashboard;
