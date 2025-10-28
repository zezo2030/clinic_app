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
import { loginUser, clearError } from '../../store/authSlice';
import { validateLoginForm } from '../../utils/validation';
import { Colors, FontSizes, Spacing } from '../../constants/colors';
import { useAppTranslation } from '../../hooks/useTranslation';

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { isLoading, error } = useSelector((state) => state.auth);
  const { t } = useAppTranslation();

  const handleLogin = async () => {
    // التحقق من البيانات
    const validation = validateLoginForm(email, password);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    dispatch(clearError());

    try {
      const result = await dispatch(loginUser({ email, password }));
      
      if (loginUser.fulfilled.match(result)) {
        const user = result.payload.user;
        
        // توجيه المستخدم حسب نوعه
        if (user.role === 'PATIENT') {
          navigation.navigate('PatientDashboard');
        } else if (user.role === 'DOCTOR') {
          navigation.navigate('DoctorDashboard');
        }
      }
    } catch (error) {
      Alert.alert(t('common.error'), t('auth.loginError'));
    }
  };

  const goToRegister = () => {
    navigation.navigate('Register');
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
          <Text style={styles.title}>{t('auth.welcome')}</Text>
          <Text style={styles.subtitle}>{t('auth.loginSubtitle')}</Text>
        </View>

        <AuthCard>
          <View style={styles.form}>
            <InputField
              label={t('auth.email')}
              value={email}
              onChangeText={setEmail}
              placeholder={t('auth.emailPlaceholder')}
              keyboardType="email-address"
              icon="email"
              error={errors.email}
            />

            <InputField
              label={t('auth.password')}
              value={password}
              onChangeText={setPassword}
              placeholder={t('auth.passwordPlaceholder')}
              secureTextEntry
              icon="lock"
              error={errors.password}
            />

            {error && <ErrorMessage message={error} />}

            <AuthButton
              title={t('auth.login')}
              onPress={handleLogin}
              loading={isLoading}
              disabled={isLoading}
            />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>{t('auth.or')}</Text>
              <View style={styles.dividerLine} />
            </View>

            <AuthButton
              title={t('auth.register')}
              onPress={goToRegister}
              variant="outline"
              icon="person-add"
              iconPosition="right"
              disabled={isLoading}
              style={styles.registerButton}
            />
          </View>
        </AuthCard>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {t('auth.testCredentials')}
          </Text>
          <Text style={styles.footerText}>{t('auth.testPassword')}</Text>
        </View>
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
  footer: {
    alignItems: 'center',
    marginTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  footerText: {
    fontSize: FontSizes.sm,
    color: Colors.text.disabled,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  registerButton: {
    backgroundColor: '#FFFFFF',
  },
});

export default LoginScreen;
