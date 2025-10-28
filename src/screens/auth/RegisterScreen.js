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
          'تم التسجيل بنجاح',
          'تم إنشاء حسابك بنجاح. يمكنك الآن تسجيل الدخول.',
          [
            {
              text: 'موافق',
              onPress: () => navigation.navigate('Login'),
            },
          ]
        );
      }
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ في التسجيل');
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
          <Text style={styles.title}>إنشاء حساب جديد</Text>
          <Text style={styles.subtitle}>انضم إلينا واحصل على أفضل الخدمات الطبية</Text>
        </View>

        <AuthCard>
          <View style={styles.form}>
            <InputField
              label="الاسم الكامل"
              value={formData.name}
              onChangeText={(text) => updateFormData('name', text)}
              placeholder="أدخل اسمك الكامل"
              icon="person"
              error={errors.name}
            />

            <InputField
              label="البريد الإلكتروني"
              value={formData.email}
              onChangeText={(text) => updateFormData('email', text)}
              placeholder="أدخل بريدك الإلكتروني"
              keyboardType="email-address"
              icon="email"
              error={errors.email}
            />

            <InputField
              label="رقم الهاتف"
              value={formData.phone}
              onChangeText={(text) => updateFormData('phone', text)}
              placeholder="أدخل رقم هاتفك"
              keyboardType="phone-pad"
              icon="phone"
              error={errors.phone}
            />

            <InputField
              label="كلمة المرور"
              value={formData.password}
              onChangeText={(text) => updateFormData('password', text)}
              placeholder="أدخل كلمة المرور"
              secureTextEntry
              icon="lock"
              error={errors.password}
            />

            <InputField
              label="تأكيد كلمة المرور"
              value={formData.confirmPassword}
              onChangeText={(text) => updateFormData('confirmPassword', text)}
              placeholder="أعد إدخال كلمة المرور"
              secureTextEntry
              icon="lock"
              error={errors.confirmPassword}
            />

            {error && <ErrorMessage message={error} />}

            <AuthButton
              title="إنشاء الحساب"
              onPress={handleRegister}
              loading={isLoading}
              disabled={isLoading}
            />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>أو</Text>
              <View style={styles.dividerLine} />
            </View>

            <AuthButton
              title="لديك حساب بالفعل؟ سجل دخولك"
              onPress={goToLogin}
              variant="outline"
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
