import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Search, X } from 'lucide-react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppTranslation } from '../../hooks/useTranslation';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/colors';
import { getDepartments, getDoctors } from '../../services/patientMockData';

const DepartmentsScreen = ({ navigation }) => {
  const { t } = useAppTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const departments = getDepartments();
  const doctors = getDoctors();

  // فلترة الأقسام حسب البحث
  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dept.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // حساب عدد الأطباء لكل قسم
  const getDoctorsCount = (departmentId) => {
    return doctors.filter(doctor => doctor.departmentId === departmentId).length;
  };

  const handleDepartmentPress = (department) => {
    const doctorsCount = getDoctorsCount(department._id);
    if (doctorsCount > 0) {
      Alert.alert(
        department.name,
        `${t('patient.departmentInfo')}\n\n${t('patient.description')}: ${department.description}\n${t('patient.availableDoctors')}: ${doctorsCount}`,
        [
          { text: t('patient.ok'), style: 'default' },
          { 
            text: t('patient.viewDoctors'), 
            onPress: () => Alert.alert(t('patient.comingSoon'), t('patient.comingSoonMessage'))
          }
        ]
      );
    } else {
      Alert.alert(
        department.name,
        `${t('patient.departmentInfo')}\n\n${t('patient.description')}: ${department.description}\n${t('patient.noDoctorsAvailable')}`,
        [{ text: t('patient.ok'), style: 'default' }]
      );
    }
  };

  const getIconComponent = (iconName) => {
    const iconProps = { size: 32, color: Colors.primary };
    
    switch (iconName) {
      case 'Heart':
        return <MaterialIcons name="favorite" {...iconProps} />;
      case 'Baby':
        return <MaterialIcons name="child-friendly" {...iconProps} />;
      case 'Stethoscope':
        return <MaterialIcons name="local-hospital" {...iconProps} />;
      case 'Eye':
        return <MaterialIcons name="visibility" {...iconProps} />;
      case 'Tooth':
        return <MaterialIcons name="local-hospital" {...iconProps} />;
      case 'Brain':
        return <MaterialIcons name="psychology" {...iconProps} />;
      default:
        return <MaterialIcons name="local-hospital" {...iconProps} />;
    }
  };

  const renderDepartmentCard = (department) => {
    const doctorsCount = getDoctorsCount(department._id);
    
    return (
      <TouchableOpacity
        key={department._id}
        style={styles.departmentCard}
        onPress={() => handleDepartmentPress(department)}
      >
        <View style={styles.departmentHeader}>
          <View style={styles.departmentIconContainer}>
            {getIconComponent(department.icon)}
          </View>
          <View style={styles.departmentInfo}>
            <Text style={styles.departmentName}>{department.name}</Text>
            <Text style={styles.departmentDescription} numberOfLines={2}>
              {department.description}
            </Text>
          </View>
          <View style={styles.departmentStats}>
            <Text style={styles.doctorsCount}>{doctorsCount}</Text>
            <Text style={styles.doctorsLabel}>{t('patient.doctors')}</Text>
          </View>
        </View>
        <View style={styles.departmentFooter}>
          <View style={styles.statusIndicator}>
            <View style={[styles.statusDot, { backgroundColor: Colors.success }]} />
            <Text style={styles.statusText}>{t('patient.active')}</Text>
          </View>
          <MaterialIcons name="chevron-right" size={20} color={Colors.text.secondary} />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('patient.departments')}</Text>
        <Text style={styles.headerSubtitle}>
          {t('patient.departmentsSubtitle')}
        </Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color={Colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder={t('patient.searchDepartments')}
            placeholderTextColor={Colors.text.secondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={20} color={Colors.text.secondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Departments List */}
      <ScrollView 
        style={styles.departmentsList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.departmentsListContent}
      >
        {filteredDepartments.length > 0 ? (
          filteredDepartments.map(renderDepartmentCard)
        ) : (
          <View style={styles.emptyState}>
            <MaterialIcons name="search" size={64} color={Colors.text.disabled} />
            <Text style={styles.emptyStateTitle}>{t('patient.noDepartmentsFound')}</Text>
            <Text style={styles.emptyStateText}>
              {searchQuery ? t('patient.tryDifferentSearch') : t('patient.noDepartmentsAvailable')}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{departments.length}</Text>
          <Text style={styles.statLabel}>{t('patient.totalDepartments')}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{doctors.length}</Text>
          <Text style={styles.statLabel}>{t('patient.totalDoctors')}</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {departments.reduce((total, dept) => total + getDoctorsCount(dept._id), 0)}
          </Text>
          <Text style={styles.statLabel}>{t('patient.totalServices')}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  headerTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
  },
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.text.primary,
    marginHorizontal: Spacing.sm,
    textAlign: 'right',
  },
  departmentsList: {
    flex: 1,
  },
  departmentsListContent: {
    padding: Spacing.lg,
  },
  departmentCard: {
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
  departmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  departmentIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  departmentInfo: {
    flex: 1,
  },
  departmentName: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  departmentDescription: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
    lineHeight: 20,
  },
  departmentStats: {
    alignItems: 'center',
    marginLeft: Spacing.sm,
  },
  doctorsCount: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  doctorsLabel: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
  },
  departmentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.xs,
  },
  statusText: {
    fontSize: FontSizes.sm,
    color: Colors.success,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyStateTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text.disabled,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  emptyStateText: {
    fontSize: FontSizes.md,
    color: Colors.text.disabled,
    textAlign: 'center',
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: FontSizes.xs,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
});

export default DepartmentsScreen;
