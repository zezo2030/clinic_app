import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTranslation } from '../../hooks/useTranslation';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/colors';
import {
  getPatientData,
  getUpcomingAppointments,
  getMedicalRecords,
  getPatientStats,
  getDoctorById,
  getDepartmentById,
  getServiceById
} from '../../services/patientMockData';

const HomeScreen = ({ navigation }) => {
  const { t } = useAppTranslation();
  const patientData = getPatientData();
  const upcomingAppointments = getUpcomingAppointments();
  const recentMedicalRecords = getMedicalRecords().slice(0, 2);
  const stats = getPatientStats();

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
      onPress: () => navigation.navigate('Appointments'),
    },
    {
      id: 'medical-record',
      title: t('patient.medicalRecord'),
      icon: 'folder',
      color: Colors.success,
      onPress: () => Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage')),
    },
    {
      id: 'departments',
      title: t('patient.departments'),
      icon: 'local-hospital',
      color: Colors.warning,
      onPress: () => navigation.navigate('Departments'),
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return Colors.success;
      case 'PENDING_CONFIRM':
        return Colors.warning;
      case 'CANCELLED':
        return Colors.error;
      default:
        return Colors.text.secondary;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return t('patient.confirmed');
      case 'PENDING_CONFIRM':
        return t('patient.pending');
      case 'CANCELLED':
        return t('patient.cancelled');
      default:
        return status;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('ar-SA', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderAppointmentCard = (appointment) => {
    const doctor = getDoctorById(appointment.doctorId);
    const department = getDepartmentById(doctor?.departmentId);
    
    return (
      <View key={appointment._id} style={styles.appointmentCard}>
        <View style={styles.appointmentInfo}>
          <Text style={styles.doctorName}>{doctor?.name}</Text>
          <Text style={styles.specialization}>{department?.name}</Text>
          <Text style={styles.appointmentDate}>
            {formatDate(appointment.startAt)} - {formatTime(appointment.startAt)}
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
    );
  };

  const renderMedicalRecordCard = (record) => {
    const doctor = getDoctorById(record.doctorId);
    
    return (
      <View key={record._id} style={styles.recordCard}>
        <View style={styles.recordHeader}>
          <Text style={styles.recordDate}>{formatDate(record.createdAt)}</Text>
          <Text style={styles.doctorName}>{doctor?.name}</Text>
        </View>
        <Text style={styles.diagnosis} numberOfLines={2}>{record.diagnosis}</Text>
        {record.prescription && record.prescription.length > 0 && (
          <Text style={styles.prescriptionCount}>
            {record.prescription.length} {t('patient.prescriptions')}
          </Text>
        )}
      </View>
    );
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
            <Text style={styles.userName}>{patientData.name}</Text>
            <Text style={styles.userRole}>{t('patient.role')}</Text>
          </View>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Profile')} 
            style={styles.profileButton}
          >
            <MaterialIcons name="person" size={24} color={Colors.text.inverse} />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalAppointments}</Text>
          <Text style={styles.statLabel}>{t('patient.totalAppointments')}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.completedAppointments}</Text>
          <Text style={styles.statLabel}>{t('patient.completedAppointments')}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.pendingAppointments}</Text>
          <Text style={styles.statLabel}>{t('patient.pendingAppointments')}</Text>
        </View>
      </View>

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
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('patient.upcomingAppointments')}</Text>
          {upcomingAppointments.length > 0 && (
            <TouchableOpacity onPress={() => navigation.navigate('Appointments')}>
              <Text style={styles.seeAllText}>{t('patient.seeAll')}</Text>
            </TouchableOpacity>
          )}
        </View>
        {upcomingAppointments.length > 0 ? (
          upcomingAppointments.slice(0, 3).map(renderAppointmentCard)
        ) : (
          <View style={styles.emptyState}>
            <MaterialIcons name="event" size={48} color={Colors.text.disabled} />
            <Text style={styles.emptyStateText}>{t('patient.noUpcomingAppointments')}</Text>
          </View>
        )}
      </View>

      {/* Recent Medical Records */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('patient.recentMedicalRecords')}</Text>
          {recentMedicalRecords.length > 0 && (
            <TouchableOpacity onPress={() => Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage'))}>
              <Text style={styles.seeAllText}>{t('patient.seeAll')}</Text>
            </TouchableOpacity>
          )}
        </View>
        {recentMedicalRecords.length > 0 ? (
          recentMedicalRecords.map(renderMedicalRecordCard)
        ) : (
          <View style={styles.emptyState}>
            <MaterialIcons name="folder" size={48} color={Colors.text.disabled} />
            <Text style={styles.emptyStateText}>{t('patient.noMedicalRecords')}</Text>
          </View>
        )}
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
  profileButton: {
    padding: Spacing.sm,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginTop: -Spacing.lg,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginHorizontal: Spacing.xs,
    alignItems: 'center',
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
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  section: {
    padding: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  seeAllText: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
    fontWeight: '500',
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
  recordCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  recordDate: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
  },
  diagnosis: {
    fontSize: FontSizes.md,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  prescriptionCount: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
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
});

export default HomeScreen;
