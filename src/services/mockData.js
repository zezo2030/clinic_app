// بيانات وهمية للتطوير
export const mockUsers = [
  {
    id: '1',
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    phone: '+1234567890',
    password: '123456',
    role: 'PATIENT',
    avatar: null,
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'د. فاطمة علي',
    email: 'doctor@example.com',
    phone: '+1234567891',
    password: '123456',
    role: 'DOCTOR',
    specialization: 'أمراض القلب',
    experience: '10 سنوات',
    avatar: null,
    createdAt: '2024-01-10',
  },
  {
    id: '3',
    name: 'سارة أحمد',
    email: 'sara@example.com',
    phone: '+1234567892',
    password: '123456',
    role: 'PATIENT',
    avatar: null,
    createdAt: '2024-01-20',
  },
  {
    id: '4',
    name: 'د. محمد حسن',
    email: 'mohamed@example.com',
    phone: '+1234567893',
    password: '123456',
    role: 'DOCTOR',
    specialization: 'طب الأطفال',
    experience: '8 سنوات',
    avatar: null,
    createdAt: '2024-01-12',
  },
];

// محاكاة التأخير في الشبكة
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// دالة تسجيل الدخول الوهمية
export const mockLogin = async (email, password) => {
  await delay(1500); // محاكاة تأخير الشبكة
  
  const user = mockUsers.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
  }
  
  // إنشاء توكن وهمي
  const token = `mock_token_${user.id}_${Date.now()}`;
  
  return {
    access_token: token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      specialization: user.specialization,
      experience: user.experience,
    }
  };
};

// دالة تسجيل حساب جديد وهمية
export const mockRegister = async (userData) => {
  await delay(2000); // محاكاة تأخير الشبكة
  
  // التحقق من وجود البريد الإلكتروني
  const existingUser = mockUsers.find(u => u.email === userData.email);
  if (existingUser) {
    throw new Error('البريد الإلكتروني مستخدم بالفعل');
  }
  
  // إنشاء مستخدم جديد
  const newUser = {
    id: String(mockUsers.length + 1),
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
    password: userData.password,
    role: 'PATIENT', // تسجيل المرضى فقط
    avatar: null,
    createdAt: new Date().toISOString().split('T')[0],
  };
  
  mockUsers.push(newUser);
  
  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    phone: newUser.phone,
    role: newUser.role,
  };
};

// دالة التحقق من صحة التوكن الوهمية
export const mockVerifyToken = async (token) => {
  await delay(500);
  
  if (!token || !token.startsWith('mock_token_')) {
    return false;
  }
  
  return true;
};

// بيانات إضافية للوحات التحكم
export const mockDashboardData = {
  patient: {
    upcomingAppointments: [
      {
        id: '1',
        doctor: 'د. فاطمة علي',
        specialization: 'أمراض القلب',
        date: '2024-01-30',
        time: '10:00',
        status: 'confirmed',
      },
      {
        id: '2',
        doctor: 'د. محمد حسن',
        specialization: 'طب الأطفال',
        date: '2024-02-05',
        time: '14:30',
        status: 'pending',
      },
    ],
    medicalHistory: [
      {
        id: '1',
        date: '2024-01-15',
        doctor: 'د. فاطمة علي',
        diagnosis: 'ضغط دم مرتفع',
        treatment: 'أدوية ضغط الدم',
      },
    ],
  },
  doctor: {
    todayAppointments: [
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
    ],
    stats: {
      totalPatients: 156,
      todayAppointments: 8,
      completedAppointments: 5,
      pendingAppointments: 3,
    },
  },
};
