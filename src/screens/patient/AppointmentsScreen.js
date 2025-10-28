import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppTranslation } from '../../hooks/useTranslation';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/colors';
import {
  getUpcomingAppointments,
  getCompletedAppointments,
  getCancelledAppointments,
  getDoctorById,
  getDepartmentById,
  getServiceById
} from '../../services/patientMockData';

const AppointmentsScreen = ({ navigation }) => {
  const { t } = useAppTranslation();
  const [activeTab, setActiveTab] = useState('upcoming');
  
  const upcomingAppointments = getUpcomingAppointments();
  const completedAppointments = getCompletedAppointments();
  const cancelledAppointments = getCancelledAppointments();

  const tabs = [
    { id: 'upcoming', label: t('patient.upcoming'), count: upcomingAppointments.length },
    { id: 'completed', label: t('patient.completed'), count: completedAppointments.length },
    { id: 'cancelled', label: t('patient.cancelled'), count: cancelledAppointments.length },
  ];

  const getAppointmentsForTab = () => {
    switch (activeTab) {
      case 'upcoming':
        return upcomingAppointments;
      case 'completed':
        return completedAppointments;
      case 'cancelled':
        return cancelledAppointments;
      default:
        return [];
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return Colors.success;
      case 'PENDING_CONFIRM':
        return Colors.warning;
      case 'CANCELLED':
        return Colors.error;
      case 'COMPLETED':
        return Colors.info;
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
      case 'COMPLETED':
        return t('patient.completed');
      default:
        return status;
    }
  };

  const getTypeText = (type) => {
    switch (type) {
      case 'IN_PERSON':
        return t('patient.inPerson');
      case 'VIDEO':
        return t('patient.videoCall');
      case 'CHAT':
        return t('patient.chat');
      default:
        return type;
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

  const handleCancelAppointment = (appointment) => {
    Alert.alert(
      t('patient.cancelAppointment'),
      t('patient.cancelAppointmentConfirm'),
      [
        { text: t('patient.no'), style: 'cancel' },
        { 
          text: t('patient.yes'), 
          style: 'destructive',
          onPress: () => {
            Alert.alert(t('patient.success'), t('patient.appointmentCancelled'));
          }
        }
      ]
    );
  };

  const handleRescheduleAppointment = (appointment) => {
    Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage'));
  };

  const renderAppointmentCard = (appointment) => {
    const doctor = getDoctorById(appointment.doctorId);
    const department = getDepartmentById(doctor?.departmentId);
    const service = getServiceById(appointment.serviceId);
    
    return (
      <View key={appointment._id} style={styles.appointmentCard}>
        <View style={styles.appointmentHeader}>
          <View style={styles.doctorInfo}>
            <Text style={styles.doctorName}>{doctor?.name}</Text>
            <Text style={styles.specialization}>{department?.name}</Text>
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

        <View style={styles.appointmentDetails}>
          <View style={styles.detailRow}>
            <MaterialIcons name="event" size={16} color={Colors.text.secondary} />
            <Text style={styles.detailText}>
              {formatDate(appointment.startAt)} - {formatTime(appointment.startAt)}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="schedule" size={16} color={Colors.text.secondary} />
            <Text style={styles.detailText}>
              {appointment.duration} {t('patient.minutes')}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="videocam" size={16} color={Colors.text.secondary} />
            <Text style={styles.detailText}>
              {getTypeText(appointment.type)}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="attach-money" size={16} color={Colors.text.secondary} />
            <Text style={styles.detailText}>
              {appointment.price} {t('patient.sar')}
            </Text>
          </View>
        </View>

        {appointment.cancellationReason && (
          <View style={styles.cancellationReason}>
            <Text style={styles.cancellationLabel}>{t('patient.cancellationReason')}:</Text>
            <Text style={styles.cancellationText}>{appointment.cancellationReason}</Text>
          </View>
        )}

        {activeTab === 'upcoming' && (
          <View style={styles.appointmentActions}>
            <TouchableOpacity 
              style={[styles.actionButton, styles.rescheduleButton]}
              onPress={() => handleRescheduleAppointment(appointment)}
            >
              <MaterialIcons name="schedule" size={16} color={Colors.info} />
              <Text style={[styles.actionButtonText, { color: Colors.info }]}>
                {t('patient.reschedule')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.actionButton, styles.cancelButton]}
              onPress={() => handleCancelAppointment(appointment)}
            >
              <MaterialIcons name="cancel" size={16} color={Colors.error} />
              <Text style={[styles.actionButtonText, { color: Colors.error }]}>
                {t('patient.cancel')}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  const renderEmptyState = () => {
    const getEmptyIcon = () => {
      switch (activeTab) {
        case 'upcoming':
          return 'event';
        case 'completed':
          return 'check-circle';
        case 'cancelled':
          return 'cancel';
        default:
          return 'event';
      }
    };

    const getEmptyMessage = () => {
      switch (activeTab) {
        case 'upcoming':
          return t('patient.noUpcomingAppointments');
        case 'completed':
          return t('patient.noCompletedAppointments');
        case 'cancelled':
          return t('patient.noCancelledAppointments');
        default:
          return t('patient.noAppointments');
      }
    };

    return (
      <View style={styles.emptyState}>
        <MaterialIcons name={getEmptyIcon()} size={64} color={Colors.text.disabled} />
        <Text style={styles.emptyStateText}>{getEmptyMessage()}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('patient.myAppointments')}</Text>
        <TouchableOpacity 
          style={styles.bookButton}
          onPress={() => Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage'))}
        >
          <MaterialIcons name="add" size={20} color={Colors.text.inverse} />
          <Text style={styles.bookButtonText}>{t('patient.bookAppointment')}</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tab,
                activeTab === tab.id && styles.activeTab
              ]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab.id && styles.activeTabText
              ]}>
                {tab.label}
              </Text>
              {tab.count > 0 && (
                <View style={[
                  styles.tabBadge,
                  activeTab === tab.id && styles.activeTabBadge
                ]}>
                  <Text style={[
                    styles.tabBadgeText,
                    activeTab === tab.id && styles.activeTabBadgeText
                  ]}>
                    {tab.count}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Appointments List */}
      <ScrollView 
        style={styles.appointmentsList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.appointmentsListContent}
      >
        {getAppointmentsForTab().length > 0 ? (
          getAppointmentsForTab().map(renderAppointmentCard)
        ) : (
          renderEmptyState()
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  headerTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  bookButtonText: {
    color: Colors.text.inverse,
    fontSize: FontSizes.sm,
    fontWeight: '500',
    marginLeft: Spacing.xs,
  },
  tabsContainer: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.background,
  },
  activeTab: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    fontWeight: '500',
  },
  activeTabText: {
    color: Colors.text.inverse,
  },
  tabBadge: {
    backgroundColor: Colors.text.secondary,
    borderRadius: 10,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    marginLeft: Spacing.xs,
    minWidth: 20,
    alignItems: 'center',
  },
  activeTabBadge: {
    backgroundColor: Colors.text.inverse,
  },
  tabBadgeText: {
    fontSize: FontSizes.xs,
    color: Colors.text.inverse,
    fontWeight: 'bold',
  },
  activeTabBadgeText: {
    color: Colors.primary,
  },
  appointmentsList: {
    flex: 1,
  },
  appointmentsListContent: {
    padding: Spacing.lg,
  },
  appointmentCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  specialization: {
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
  appointmentDetails: {
    marginBottom: Spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  detailText: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    marginLeft: Spacing.sm,
  },
  cancellationReason: {
    backgroundColor: Colors.error + '10',
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  cancellationLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.error,
    marginBottom: Spacing.xs,
  },
  cancellationText: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
  },
  appointmentActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    flex: 0.48,
    justifyContent: 'center',
  },
  rescheduleButton: {
    borderColor: Colors.info,
    backgroundColor: Colors.info + '10',
  },
  cancelButton: {
    borderColor: Colors.error,
    backgroundColor: Colors.error + '10',
  },
  actionButtonText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    marginLeft: Spacing.xs,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyStateText: {
    fontSize: FontSizes.md,
    color: Colors.text.disabled,
    marginTop: Spacing.md,
    textAlign: 'center',
  },
});

export default AppointmentsScreen;
