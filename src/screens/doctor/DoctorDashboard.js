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

const DoctorDashboard = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { user } = useSelector((state) => state.auth);
  const { t } = useAppTranslation();

  const handleLogout = () => {
    Alert.alert(
      t('doctor.logout'),
      t('doctor.logoutConfirm'),
      [
        {
          text: t('doctor.cancel'),
          style: 'cancel',
        },
        {
          text: t('doctor.logout'),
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
      id: 'today-appointments',
      title: t('doctor.todayAppointments'),
      icon: 'today',
      color: Colors.primary,
      onPress: () => Alert.alert(t('doctor.comingSoon'), t('doctor.comingSoonMessage')),
    },
    {
      id: 'patients-list',
      title: t('doctor.patientsList'),
      icon: 'people',
      color: Colors.info,
      onPress: () => Alert.alert(t('doctor.comingSoon'), t('doctor.comingSoonMessage')),
    },
    {
      id: 'add-prescription',
      title: t('doctor.addPrescription'),
      icon: 'add-circle',
      color: Colors.success,
      onPress: () => Alert.alert(t('doctor.comingSoon'), t('doctor.comingSoonMessage')),
    },
    {
      id: 'reports',
      title: t('doctor.reports'),
      icon: 'assessment',
      color: Colors.warning,
      onPress: () => Alert.alert(t('doctor.comingSoon'), t('doctor.comingSoonMessage')),
    },
  ];

  const todayAppointments = [
    {
      id: '1',
      patient: 'أحمد محمد',
      time: '09:00',
      status: 'confirmed',
      notes: 'فحص دوري',
    },
    {
      id: '2',
      patient: 'سارة أحمد',
      time: '11:30',
      status: 'confirmed',
      notes: 'متابعة العلاج',
    },
    {
      id: '3',
      patient: 'محمد علي',
      time: '14:00',
      status: 'pending',
      notes: 'موعد جديد',
    },
  ];

  const stats = {
    totalPatients: 156,
    todayAppointments: 8,
    completedAppointments: 5,
    pendingAppointments: 3,
  };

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
        return t('doctor.confirmed');
      case 'pending':
        return t('doctor.pending');
      case 'cancelled':
        return t('doctor.cancelled');
      default:
        return status;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={Colors.gradients.secondary}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.userInfo}>
            <Text style={styles.welcomeText}>{t('doctor.welcome')}</Text>
            <Text style={styles.userName}>{user?.name}</Text>
            <Text style={styles.userRole}>{user?.specialization}</Text>
            <Text style={styles.experience}>{user?.experience}</Text>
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

      {/* Stats Cards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('doctor.todayStats')}</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.todayAppointments}</Text>
            <Text style={styles.statLabel}>{t('doctor.todayAppointments')}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.completedAppointments}</Text>
            <Text style={styles.statLabel}>{t('doctor.completed')}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.pendingAppointments}</Text>
            <Text style={styles.statLabel}>{t('doctor.pending')}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.totalPatients}</Text>
            <Text style={styles.statLabel}>{t('doctor.totalPatients')}</Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('doctor.quickActions')}</Text>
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

      {/* Today's Appointments */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('doctor.todayAppointments')}</Text>
        {todayAppointments.length > 0 ? (
          todayAppointments.map((appointment) => (
            <View key={appointment.id} style={styles.appointmentCard}>
              <View style={styles.appointmentInfo}>
                <Text style={styles.patientName}>{appointment.patient}</Text>
                <Text style={styles.appointmentTime}>{appointment.time}</Text>
                <Text style={styles.appointmentNotes}>{appointment.notes}</Text>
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
            <Text style={styles.emptyStateText}>{t('doctor.noAppointmentsToday')}</Text>
          </View>
        )}
      </View>

      {/* User Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('doctor.accountInfo')}</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <MaterialIcons name="email" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{user?.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="phone" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{user?.phone}</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="work" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{user?.specialization}</Text>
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
    fontSize: FontSizes.md,
    color: Colors.text.inverse,
    fontWeight: '500',
  },
  experience: {
    fontSize: FontSizes.sm,
    color: Colors.text.inverse,
    opacity: 0.8,
    marginTop: Spacing.xs,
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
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
  statNumber: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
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
  patientName: {
    fontSize: FontSizes.md,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  appointmentTime: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    marginVertical: Spacing.xs,
  },
  appointmentNotes: {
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

export default DoctorDashboard;
