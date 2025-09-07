// Mock data hooks for fallback when API is not available

export const useMockSchedule = () => {
  const schedule = [
    {
      id: '1',
      date: '2025-01-08',
      subject: 'Matematika',
      teacher: 'Aziz Karimov',
      startTime: '09:00',
      endTime: '09:45',
      status: 'confirmed',
      room: '201',
      class: '10-A'
    },
    {
      id: '2',
      date: '2025-01-08',
      subject: 'Fizika',
      teacher: 'Dilshod Umarov',
      startTime: '10:00',
      endTime: '10:45',
      status: 'pending',
      room: '305',
      class: '10-A'
    },
    {
      id: '3',
      date: '2025-01-08',
      subject: 'Kimyo',
      teacher: 'Noila Rahimova',
      startTime: '11:00',
      endTime: '11:45',
      status: 'confirmed',
      room: '108',
      class: '10-A'
    },
    {
      id: '4',
      date: '2025-01-09',
      subject: 'Tarix',
      teacher: 'Sevara Qosimova',
      startTime: '09:00',
      endTime: '09:45',
      status: 'confirmed',
      room: '204',
      class: '10-A'
    },
    {
      id: '5',
      date: '2025-01-09',
      subject: 'Biologiya',
      teacher: 'Jamshid Alimov',
      startTime: '10:00',
      endTime: '10:45',
      status: 'pending',
      room: '310',
      class: '10-A'
    }
  ];

  return { schedule };
};

export const useMockStats = (userRole: string) => {
  const stats = {
    director: {
      totalStudents: 1234,
      totalTeachers: 56,
      totalClasses: 42,
      attendanceRate: 89.5
    },
    teacher: {
      totalClasses: 24,
      attendanceRate: 92,
      studentsTeaching: 120
    },
    student: {
      attendanceRate: 88,
      totalClasses: 36,
      missedClasses: 4
    }
  };

  return stats[userRole as keyof typeof stats] || stats.student;
};