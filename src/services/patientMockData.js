// بيانات تجريبية للمريض تتبع بنية API
export const mockPatientData = {
  // بيانات المستخدم (User)
  user: {
    _id: '64f1a2b3c4d5e6f7g8h9i0j1',
    name: 'أحمد محمد علي',
    email: 'ahmed@example.com',
    phone: '+966501234567',
    role: 'PATIENT',
    status: 'ACTIVE',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-15T10:00:00.000Z'
  },

  // الأقسام/التخصصات (Departments)
  departments: [
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0d1',
      name: 'أمراض القلب',
      description: 'تشخيص وعلاج أمراض القلب والأوعية الدموية',
      icon: 'Heart',
      isActive: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0d2',
      name: 'طب الأطفال',
      description: 'رعاية صحية شاملة للأطفال من الولادة حتى المراهقة',
      icon: 'Baby',
      isActive: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0d3',
      name: 'الجراحة العامة',
      description: 'العمليات الجراحية العامة والطوارئ الجراحية',
      icon: 'Stethoscope',
      isActive: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0d4',
      name: 'طب العيون',
      description: 'تشخيص وعلاج أمراض العيون والجراحات البصرية',
      icon: 'Eye',
      isActive: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0d5',
      name: 'طب الأسنان',
      description: 'علاج الأسنان واللثة والجراحات الفموية',
      icon: 'Tooth',
      isActive: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0d6',
      name: 'الطب النفسي',
      description: 'تشخيص وعلاج الاضطرابات النفسية والعقلية',
      icon: 'Brain',
      isActive: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    }
  ],

  // الأطباء (Doctors)
  doctors: [
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0doc1',
      userId: '64f1a2b3c4d5e6f7g8h9i0j2',
      name: 'د. فاطمة علي',
      licenseNumber: 'DOC123456',
      yearsOfExperience: 8,
      departmentId: '64f1a2b3c4d5e6f7g8h9i0d1',
      photos: ['https://example.com/doctor1.jpg'],
      bio: 'أخصائية أمراض القلب مع خبرة واسعة في تشخيص وعلاج أمراض القلب والأوعية الدموية',
      status: 'APPROVED',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0doc2',
      userId: '64f1a2b3c4d5e6f7g8h9i0j3',
      name: 'د. محمد حسن',
      licenseNumber: 'DOC123457',
      yearsOfExperience: 12,
      departmentId: '64f1a2b3c4d5e6f7g8h9i0d2',
      photos: ['https://example.com/doctor2.jpg'],
      bio: 'أخصائي طب الأطفال مع خبرة في رعاية الأطفال حديثي الولادة والمراهقين',
      status: 'APPROVED',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0doc3',
      userId: '64f1a2b3c4d5e6f7g8h9i0j4',
      name: 'د. سارة أحمد',
      licenseNumber: 'DOC123458',
      yearsOfExperience: 6,
      departmentId: '64f1a2b3c4d5e6f7g8h9i0d3',
      photos: ['https://example.com/doctor3.jpg'],
      bio: 'أخصائية جراحة عامة مع خبرة في العمليات الجراحية المعقدة',
      status: 'APPROVED',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    }
  ],

  // المواعيد (Appointments)
  appointments: [
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0a1',
      doctorId: '64f1a2b3c4d5e6f7g8h9i0doc1',
      patientId: '64f1a2b3c4d5e6f7g8h9i0j1',
      serviceId: '64f1a2b3c4d5e6f7g8h9i0s1',
      startAt: '2024-02-15T10:00:00.000Z',
      endAt: '2024-02-15T10:30:00.000Z',
      status: 'CONFIRMED',
      type: 'IN_PERSON',
      price: 150,
      duration: 30,
      requiresPayment: true,
      paymentStatus: 'COMPLETED',
      createdAt: '2024-01-15T00:00:00.000Z',
      updatedAt: '2024-01-15T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0a2',
      doctorId: '64f1a2b3c4d5e6f7g8h9i0doc2',
      patientId: '64f1a2b3c4d5e6f7g8h9i0j1',
      serviceId: '64f1a2b3c4d5e6f7g8h9i0s2',
      startAt: '2024-02-20T14:30:00.000Z',
      endAt: '2024-02-20T15:00:00.000Z',
      status: 'PENDING_CONFIRM',
      type: 'VIDEO',
      price: 200,
      duration: 30,
      requiresPayment: true,
      paymentStatus: 'PENDING',
      createdAt: '2024-01-20T00:00:00.000Z',
      updatedAt: '2024-01-20T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0a3',
      doctorId: '64f1a2b3c4d5e6f7g8h9i0doc1',
      patientId: '64f1a2b3c4d5e6f7g8h9i0j1',
      serviceId: '64f1a2b3c4d5e6f7g8h9i0s1',
      startAt: '2024-01-10T09:00:00.000Z',
      endAt: '2024-01-10T09:30:00.000Z',
      status: 'COMPLETED',
      type: 'IN_PERSON',
      price: 150,
      duration: 30,
      requiresPayment: true,
      paymentStatus: 'COMPLETED',
      createdAt: '2024-01-05T00:00:00.000Z',
      updatedAt: '2024-01-10T09:30:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0a4',
      doctorId: '64f1a2b3c4d5e6f7g8h9i0doc3',
      patientId: '64f1a2b3c4d5e6f7g8h9i0j1',
      serviceId: '64f1a2b3c4d5e6f7g8h9i0s3',
      startAt: '2024-01-05T11:00:00.000Z',
      endAt: '2024-01-05T11:30:00.000Z',
      status: 'CANCELLED',
      type: 'IN_PERSON',
      price: 300,
      duration: 30,
      requiresPayment: true,
      paymentStatus: 'NONE',
      cancellationReason: 'تغيير في المواعيد',
      cancelledAt: '2024-01-04T15:00:00.000Z',
      cancelledBy: '64f1a2b3c4d5e6f7g8h9i0j1',
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-04T15:00:00.000Z'
    }
  ],

  // السجلات الطبية (Medical Records)
  medicalRecords: [
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0m1',
      patientId: '64f1a2b3c4d5e6f7g8h9i0j1',
      doctorId: '64f1a2b3c4d5e6f7g8h9i0j2',
      appointmentId: '64f1a2b3c4d5e6f7g8h9i0a3',
      version: 1,
      diagnosis: 'ارتفاع ضغط الدم المرحلة الأولى',
      prescription: [
        {
          medication: 'أملوديبين',
          dosage: '5 مجم',
          duration: '30 يوم',
          instructions: 'تناول قرص واحد يومياً في الصباح'
        },
        {
          medication: 'لوسارتان',
          dosage: '50 مجم',
          duration: '30 يوم',
          instructions: 'تناول قرص واحد يومياً في المساء'
        }
      ],
      notes: 'المريض يعاني من ارتفاع ضغط الدم المرحلة الأولى. تم وصف العلاج المناسب مع ضرورة المتابعة الدورية.',
      vitalSigns: {
        bloodPressure: '140/90',
        temperature: 36.5,
        heartRate: 85,
        weight: 75,
        height: 175
      },
      attachments: [
        {
          type: 'image',
          url: 'https://example.com/ecg.jpg',
          name: 'تخطيط القلب',
          size: 1024000
        }
      ],
      isActive: true,
      createdAt: '2024-01-10T09:30:00.000Z',
      updatedAt: '2024-01-10T09:30:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0m2',
      patientId: '64f1a2b3c4d5e6f7g8h9i0j1',
      doctorId: '64f1a2b3c4d5e6f7g8h9i0j2',
      appointmentId: '64f1a2b3c4d5e6f7g8h9i0a4',
      version: 1,
      diagnosis: 'التهاب في الحلق',
      prescription: [
        {
          medication: 'أموكسيسيلين',
          dosage: '500 مجم',
          duration: '7 أيام',
          instructions: 'تناول قرص واحد كل 8 ساعات'
        }
      ],
      notes: 'المريض يعاني من التهاب في الحلق. تم وصف المضاد الحيوي المناسب مع الراحة.',
      vitalSigns: {
        temperature: 38.2,
        heartRate: 95
      },
      isActive: true,
      createdAt: '2024-01-05T11:30:00.000Z',
      updatedAt: '2024-01-05T11:30:00.000Z'
    }
  ],

  // الخدمات (Services)
  services: [
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0s1',
      name: 'استشارة قلبية',
      description: 'استشارة طبية متخصصة في أمراض القلب',
      price: 150,
      duration: 30,
      departmentId: '64f1a2b3c4d5e6f7g8h9i0d1',
      isActive: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0s2',
      name: 'استشارة أطفال',
      description: 'استشارة طبية متخصصة في طب الأطفال',
      price: 200,
      duration: 30,
      departmentId: '64f1a2b3c4d5e6f7g8h9i0d2',
      isActive: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    },
    {
      _id: '64f1a2b3c4d5e6f7g8h9i0s3',
      name: 'استشارة جراحية',
      description: 'استشارة طبية متخصصة في الجراحة العامة',
      price: 300,
      duration: 30,
      departmentId: '64f1a2b3c4d5e6f7g8h9i0d3',
      isActive: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      updatedAt: '2024-01-01T00:00:00.000Z'
    }
  ]
};

// دوال مساعدة للحصول على البيانات
export const getPatientData = () => mockPatientData.user;

export const getDepartments = () => mockPatientData.departments.filter(dept => dept.isActive);

export const getDoctors = () => mockPatientData.doctors.filter(doctor => doctor.status === 'APPROVED');

export const getAppointments = (status = null) => {
  let appointments = mockPatientData.appointments;
  if (status) {
    appointments = appointments.filter(apt => apt.status === status);
  }
  return appointments.sort((a, b) => new Date(a.startAt) - new Date(b.startAt));
};

export const getUpcomingAppointments = () => {
  const now = new Date();
  return mockPatientData.appointments
    .filter(apt => new Date(apt.startAt) > now && (apt.status === 'CONFIRMED' || apt.status === 'PENDING_CONFIRM'))
    .sort((a, b) => new Date(a.startAt) - new Date(b.startAt));
};

export const getCompletedAppointments = () => {
  return mockPatientData.appointments
    .filter(apt => apt.status === 'COMPLETED')
    .sort((a, b) => new Date(b.startAt) - new Date(a.startAt));
};

export const getCancelledAppointments = () => {
  return mockPatientData.appointments
    .filter(apt => apt.status === 'CANCELLED')
    .sort((a, b) => new Date(b.startAt) - new Date(a.startAt));
};

export const getMedicalRecords = () => {
  return mockPatientData.medicalRecords
    .filter(record => record.isActive)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

export const getDoctorById = (doctorId) => {
  return mockPatientData.doctors.find(doctor => doctor._id === doctorId);
};

export const getDepartmentById = (departmentId) => {
  return mockPatientData.departments.find(dept => dept._id === departmentId);
};

export const getServiceById = (serviceId) => {
  return mockPatientData.services.find(service => service._id === serviceId);
};

// إحصائيات المريض
export const getPatientStats = () => {
  const appointments = mockPatientData.appointments;
  const totalAppointments = appointments.length;
  const completedAppointments = appointments.filter(apt => apt.status === 'COMPLETED').length;
  const cancelledAppointments = appointments.filter(apt => apt.status === 'CANCELLED').length;
  const pendingAppointments = appointments.filter(apt => apt.status === 'PENDING_CONFIRM').length;
  const confirmedAppointments = appointments.filter(apt => apt.status === 'CONFIRMED').length;
  
  return {
    totalAppointments,
    completedAppointments,
    cancelledAppointments,
    pendingAppointments,
    confirmedAppointments,
    totalMedicalRecords: mockPatientData.medicalRecords.length
  };
};
