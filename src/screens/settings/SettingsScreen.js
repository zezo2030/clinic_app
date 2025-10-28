import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAppTranslation } from '../../hooks/useTranslation';
import { useLanguage } from '../../contexts/LanguageContext';
import { Colors, FontSizes, Spacing, BorderRadius } from '../../constants/colors';

const SettingsScreen = () => {
  const navigation = useNavigation();
  const { t } = useAppTranslation();
  const { currentLanguage, changeLanguage } = useLanguage();

  const handleLanguageChange = () => {
    const newLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    
    Alert.alert(
      t('settings.changeLanguage'),
      t('settings.restartRequired'),
      [
        {
          text: t('common.cancel'),
          style: 'cancel',
        },
        {
          text: t('common.ok'),
          onPress: () => {
            changeLanguage(newLanguage);
            Alert.alert(
              t('settings.languageChanged'),
              t('settings.restartRequired')
            );
          },
        },
      ]
    );
  };

  const settingsOptions = [
    {
      id: 'language',
      title: t('settings.language'),
      subtitle: currentLanguage === 'ar' ? t('settings.arabic') : t('settings.english'),
      icon: 'language',
      onPress: handleLanguageChange,
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <LinearGradient
        colors={Colors.gradients.primary}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()} 
            style={styles.backButton}
          >
            <MaterialIcons 
              name="arrow-back" 
              size={24} 
              color={Colors.text.inverse} 
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('settings.title')}</Text>
          <View style={styles.placeholder} />
        </View>
      </LinearGradient>

      {/* Settings Options */}
      <View style={styles.section}>
        {settingsOptions.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={styles.optionCard}
            onPress={option.onPress}
          >
            <View style={styles.optionContent}>
              <View style={styles.optionIcon}>
                <MaterialIcons name={option.icon} size={24} color={Colors.primary} />
              </View>
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
              </View>
              <MaterialIcons 
                name="chevron-right" 
                size={24} 
                color={Colors.text.secondary} 
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Language Info */}
      <View style={styles.section}>
        <View style={styles.infoCard}>
          <MaterialIcons name="info" size={20} color={Colors.info} />
          <Text style={styles.infoText}>
            {t('settings.currentLanguage')}: {currentLanguage === 'ar' ? t('settings.arabic') : t('settings.english')}
          </Text>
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
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: Spacing.sm,
  },
  headerTitle: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text.inverse,
  },
  placeholder: {
    width: 40,
  },
  section: {
    padding: Spacing.lg,
  },
  optionCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginEnd: Spacing.md,
  },
  optionText: {
    flex: 1,
  },
  optionTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  optionSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.text.secondary,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.info + '20',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  infoText: {
    fontSize: FontSizes.sm,
    color: Colors.info,
    marginStart: Spacing.sm,
    flex: 1,
  },
});

export default SettingsScreen;
