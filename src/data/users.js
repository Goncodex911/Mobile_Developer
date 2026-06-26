export const users = [
  {
    id: 1,
    username: 'thuan',
    password: '123456',
    fullName: 'Nguyen Hieu Thuan',
    role: 'Administrator',
  },
  {
    id: 2,
    username: 'Hoai',
    password: '123456',
    fullName: 'Tran Thi Hoai',
    role: 'Member',
  },
];

export const menuItems = [
  {
    section: 'HỌC TẬP',
    items: [
      {
        id: 'schedule',
        label: 'Thời khóa biểu',
        icon: 'calendar-outline',
        iconBg: '#EEF2FF',
        iconColor: '#4F46E5',
        screen: 'Schedule',
      },
      {
        id: 'exam',
        label: 'Lịch thi',
        icon: 'document-text-outline',
        iconBg: '#FEF3C7',
        iconColor: '#D97706',
        screen: 'Exam',
      },
      {
        id: 'grades',
        label: 'Điểm số',
        icon: 'star-outline',
        iconBg: '#ECFDF5',
        iconColor: '#059669',
        screen: 'Grades',
      },
      {
        id: 'attendance',
        label: 'Điểm danh',
        icon: 'checkmark-circle-outline',
        iconBg: '#FFF7ED',
        iconColor: '#EA580C',
        screen: 'Attendance',
      },
    ],
  },
  {
    section: 'TIỆN ÍCH',
    items: [
      {
        id: 'tasks',
        label: 'Công việc',
        icon: 'list-outline',
        iconBg: '#F0FDF4',
        iconColor: '#16A34A',
        screen: 'Tasks',
      },
      {
        id: 'profile',
        label: 'Hồ sơ',
        icon: 'person-outline',
        iconBg: '#F5F3FF',
        iconColor: '#7C3AED',
        screen: 'Profile',
      },
      {
        id: 'semester',
        label: 'Lịch học kỳ',
        icon: 'school-outline',
        iconBg: '#EFF6FF',
        iconColor: '#2563EB',
        screen: 'Semester',
        halfRow: true,
      },
    ],
  },
];
