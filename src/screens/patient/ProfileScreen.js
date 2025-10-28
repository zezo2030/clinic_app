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
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useAppTranslation } from '../../hooks/useTranslation';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/colors';
import { logout } from '../../store/authSlice';
import {
  getPatientData,
  getPatientStats,
  getMedicalRecords,
  getDoctorById
} from '../../services/patientMockData';

const ProfileScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { t } = useAppTranslation();
  const patientData = getPatientData();
  const stats = getPatientStats();
  const medicalRecords = getMedicalRecords();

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

  const handleEditProfile = () => {
    Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage'));
  };

  const handleChangeLanguage = () => {
    navigation.navigate('Settings');
  };

  const handleViewMedicalRecords = () => {
    Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage'));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderMedicalRecordCard = (record) => {
    const doctor = getDoctorById(record.doctorId);
    
    return (
      <TouchableOpacity
        key={record._id}
        style={styles.recordCard}
        onPress={() => Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage'))}
      >
        <View style={styles.recordHeader}>
          <Text style={styles.recordDate}>{formatDate(record.createdAt)}</Text>
          <Text style={styles.doctorName}>{doctor?.name}</Text>
        </View>
        <Text style={styles.diagnosis} numberOfLines={2}>{record.diagnosis}</Text>
        {record.prescription && record.prescription.length > 0 && (
          <View style={styles.prescriptionInfo}>
            <MaterialIcons name="medication" size={16} color={Colors.primary} />
            <Text style={styles.prescriptionCount}>
              {record.prescription.length} {t('patient.prescriptions')}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const profileActions = [
    {
      id: 'edit-profile',
      title: t('patient.editProfile'),
      icon: 'edit',
      color: Colors.primary,
      onPress: handleEditProfile,
    },
    {
      id: 'medical-records',
      title: t('patient.medicalRecords'),
      icon: 'folder',
      color: Colors.success,
      onPress: handleViewMedicalRecords,
    },
    {
      id: 'language',
      title: t('patient.changeLanguage'),
      icon: 'language',
      color: Colors.info,
      onPress: handleChangeLanguage,
    },
    {
      id: 'notifications',
      title: t('patient.notifications'),
      icon: 'notifications',
      color: Colors.warning,
      onPress: () => Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage')),
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <LinearGradient
        colors={Colors.gradients.primary}
        style={styles.header}
      >
        <View style={styles.profileInfo}>
          <View style={styles.avatarContainer}>
            <MaterialIcons name="person" size={40} color={Colors.text.inverse} />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{patientData.name}</Text>
            <Text style={styles.userEmail}>{patientData.email}</Text>
            <Text style={styles.userPhone}>{patientData.phone}</Text>
          </View>
          <TouchableOpacity 
            style={styles.editButton}
            onPress={handleEditProfile}
          >
            <MaterialIcons name="edit" size={20} color={Colors.text.inverse} />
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
          <Text style={styles.statNumber}>{stats.cancelledAppointments}</Text>
          <Text style={styles.statLabel}>{t('patient.cancelledAppointments')}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalMedicalRecords}</Text>
          <Text style={styles.statLabel}>{t('patient.medicalRecords')}</Text>
        </View>
      </View>

      {/* Profile Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('patient.profileSettings')}</Text>
        <View style={styles.actionsGrid}>
          {profileActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.actionCard}
              onPress={action.onPress}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                <MaterialIcons name={action.icon} size={24} color={Colors.text.inverse} />
              </View>
              <Text style={styles.actionText}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recent Medical Records */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('patient.recentMedicalRecords')}</Text>
          {medicalRecords.length > 0 && (
            <TouchableOpacity onPress={handleViewMedicalRecords}>
              <Text style={styles.seeAllText}>{t('patient.seeAll')}</Text>
            </TouchableOpacity>
          )}
        </View>
        {medicalRecords.length > 0 ? (
          medicalRecords.slice(0, 3).map(renderMedicalRecordCard)
        ) : (
          <View style={styles.emptyState}>
            <MaterialIcons name="folder" size={48} color={Colors.text.disabled} />
            <Text style={styles.emptyStateText}>{t('patient.noMedicalRecords')}</Text>
          </View>
        )}
      </View>

      {/* Account Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('patient.accountInfo')}</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <MaterialIcons name="email" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{patientData.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="phone" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{patientData.phone}</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="person" size={20} color={Colors.text.secondary} />
            <Text style={styles.infoText}>{t('patient.role')}</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="check-circle" size={20} color={Colors.success} />
            <Text style={styles.infoText}>{t('patient.accountActive')}</Text>
          </View>
        </View>
      </View>

      {/* Logout Button */}
      <View style={styles.section}>
        <TouchableOpacity 
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <MaterialIcons name="logout" size={20} color={Colors.text.inverse} />
          <Text style={styles.logoutButtonText}>{t('patient.logout')}</Text>
        </TouchableOpacity>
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
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.text.inverse + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text.inverse,
    marginBottom: Spacing.xs,
  },
  userEmail: {
    fontSize: FontSizes.md,
    color: Colors.text.inverse,
    opacity: 0.8,
    marginBottom: Spacing.xs,
  },
  userPhone: {
    fontSize: FontSizes.sm,
    color: Colors.text.inverse,
    opacity: 0.8,
  },
  editButton: {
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
    padding: Spacing.sm,
    marginHorizontal: Spacing.xs,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  statNumber: {
    fontSize: FontSizes.lg,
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
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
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
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  actionText: {
    fontSize: FontSizes.sm,
    color: Colors.text.primary,
    textAlign: 'center',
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
  doctorName: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.text.primary,
  },
  diagnosis: {
    fontSize: FontSizes.md,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  prescriptionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prescriptionCount: {
    fontSize: FontSizes.sm,
    color: Colors.primary,
    fontWeight: '500',
    marginLeft: Spacing.xs,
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
    marginLeft: Spacing.sm,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.error,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  logoutButtonText: {
    color: Colors.text.inverse,
    fontSize: FontSizes.md,
    fontWeight: '500',
    marginLeft: Spacing.sm,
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

export default ProfileScreen;
