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

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { isLoading, error } = useSelector((state) => state.auth);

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
      Alert.alert('خطأ', 'حدث خطأ في تسجيل الدخول');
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
          <Text style={styles.title}>مرحباً بك</Text>
          <Text style={styles.subtitle}>سجل دخولك للوصول إلى حسابك</Text>
        </View>

        <AuthCard>
          <View style={styles.form}>
            <InputField
              label="البريد الإلكتروني"
              value={email}
              onChangeText={setEmail}
              placeholder="أدخل بريدك الإلكتروني"
              keyboardType="email-address"
              icon="email"
              error={errors.email}
            />

            <InputField
              label="كلمة المرور"
              value={password}
              onChangeText={setPassword}
              placeholder="أدخل كلمة المرور"
              secureTextEntry
              icon="lock"
              error={errors.password}
            />

            {error && <ErrorMessage message={error} />}

            <AuthButton
              title="تسجيل الدخول"
              onPress={handleLogin}
              loading={isLoading}
              disabled={isLoading}
            />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>أو</Text>
              <View style={styles.dividerLine} />
            </View>

            <AuthButton
              title="إنشاء حساب جديد"
              onPress={goToRegister}
              variant="outline"
              disabled={isLoading}
            />
          </View>
        </AuthCard>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            للاختبار: استخدم ahmed@example.com أو doctor@example.com
          </Text>
          <Text style={styles.footerText}>كلمة المرور: 123456</Text>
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
});

export default LoginScreen;
