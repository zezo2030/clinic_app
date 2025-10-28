import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import AuthCard from '../../components/auth/AuthCard';
import InputField from '../../components/common/InputField';
import AuthButton from '../../components/auth/AuthButton';
import ErrorMessage from '../../components/common/ErrorMessage';
import { registerUser, clearError } from '../../store/authSlice';
import { validateRegisterForm } from '../../utils/validation';
import { Colors, FontSizes, Spacing } from '../../constants/colors';
import { useAppTranslation } from '../../hooks/useTranslation';

const RegisterScreen = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { isLoading, error } = useSelector((state) => state.auth);
  const { t } = useAppTranslation();

  const handleRegister = async () => {
    // التحقق من البيانات
    const validation = validateRegisterForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    dispatch(clearError());

    try {
      const result = await dispatch(registerUser({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      }));

      if (registerUser.fulfilled.match(result)) {
        Alert.alert(
          t('auth.registerSuccess'),
          t('auth.registerSuccessMessage'),
          [
            {
              text: t('auth.ok'),
              onPress: () => navigation.navigate('Login'),
            },
          ]
        );
      }
    } catch (error) {
      Alert.alert(t('common.error'), t('auth.registerError'));
    }
  };

  const goToLogin = () => {
    navigation.navigate('Login');
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{t('auth.createAccount')}</Text>
          <Text style={styles.subtitle}>{t('auth.createAccountSubtitle')}</Text>
        </View>

        <AuthCard>
          <View style={styles.form}>
            <InputField
              label={t('auth.fullName')}
              value={formData.name}
              onChangeText={(text) => updateFormData('name', text)}
              placeholder={t('auth.fullNamePlaceholder')}
              icon="person"
              error={errors.name}
            />

            <InputField
              label={t('auth.email')}
              value={formData.email}
              onChangeText={(text) => updateFormData('email', text)}
              placeholder={t('auth.emailPlaceholder')}
              keyboardType="email-address"
              icon="email"
              error={errors.email}
            />

            <InputField
              label={t('auth.phone')}
              value={formData.phone}
              onChangeText={(text) => updateFormData('phone', text)}
              placeholder={t('auth.phonePlaceholder')}
              keyboardType="phone-pad"
              icon="phone"
              error={errors.phone}
            />

            <InputField
              label={t('auth.password')}
              value={formData.password}
              onChangeText={(text) => updateFormData('password', text)}
              placeholder={t('auth.passwordPlaceholder')}
              secureTextEntry
              icon="lock"
              error={errors.password}
            />

            <InputField
              label={t('auth.confirmPassword')}
              value={formData.confirmPassword}
              onChangeText={(text) => updateFormData('confirmPassword', text)}
              placeholder={t('auth.confirmPasswordPlaceholder')}
              secureTextEntry
              icon="lock"
              error={errors.confirmPassword}
            />

            {error && <ErrorMessage message={error} />}

            <AuthButton
              title={t('auth.createAccountButton')}
              onPress={handleRegister}
              loading={isLoading}
              disabled={isLoading}
            />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>{t('auth.or')}</Text>
              <View style={styles.dividerLine} />
            </View>

            <AuthButton
              title={t('auth.alreadyHaveAccount')}
              onPress={goToLogin}
              variant="outline"
              icon="log-in"
              iconPosition="right"
              disabled={isLoading}
            />
          </View>
        </AuthCard>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  title: {
    fontSize: FontSizes.xxxl,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerText: {
    marginHorizontal: Spacing.md,
    color: Colors.text.secondary,
    fontSize: FontSizes.sm,
  },
});

export default RegisterScreen;
