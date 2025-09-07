import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, Calendar, CheckCircle, XCircle, Clock, BookOpen } from 'lucide-react';
import { useApp } from './contexts/AppContext';
import { useTranslation } from './utils/translations';
import { useApi } from './hooks/useApi';
import { useMockStats } from './hooks/useMockData';

export const Dashboard: React.FC = () => {
  const { user } = useApp();
  const t = useTranslation(useApp().language);
  
  // Fetch dashboard statistics from API with fallback to mock data
  const { data: statsData, loading: statsLoading, error } = useApi('/dashboard/stats');
  const mockStats = useMockStats(user?.role || 'student');
  const stats = statsData?.stats || mockStats;

  // Mock data
  const attendanceData = [
    { name: 'Kelgan', value: 85, color: '#10b981' },
    { name: 'Kelmagan', value: 15, color: '#ef4444' }
  ];

  const weeklyData = [
    { day: 'Dush', attendance: 92 },
    { day: 'Sesh', attendance: 88 },
    { day: 'Chor', attendance: 95 },
    { day: 'Pay', attendance: 87 },
    { day: 'Jum', attendance: 91 },
    { day: 'Shan', attendance: 89 }
  ];

  const todayClasses = [
    {
      id: 1,
      subject: 'Matematika',
      time: '09:00 - 09:45',
      teacher: 'Aziz Karimov',
      status: 'confirmed',
      room: '201'
    },
    {
      id: 2,
      subject: 'Fizika',
      time: '10:00 - 10:45',
      teacher: 'Dilshod Umarov',
      status: 'pending',
      room: '305'
    },
    {
      id: 3,
      subject: 'Kimyo',
      time: '11:00 - 11:45',
      teacher: 'Noila Rahimova',
      status: 'confirmed',
      room: '108'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">✅ {t.confirmed}</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">⏳ {t.pending}</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">❌ {t.rejected}</Badge>;
      default:
        return null;
    }
  };

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    trend?: string;
    color: string;
  }> = ({ title, value, icon, trend, color }) => (
    <Card className="transition-all duration-200 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
            <p className="text-2xl text-gray-900 dark:text-white">{value}</p>
            {trend && (
              <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                {trend}
              </p>
            )}
          </div>
          <div className={`${color} rounded-full p-3`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl mb-2">{t.welcome}, {user?.name}! 👋</h1>
            <p className="opacity-90">
              {user?.role === 'teacher' && 'Bugun 5 ta dars va 120 ta o\'quvchi sizni kutmoqda'}
              {user?.role === 'student' && 'Bugun 6 ta dars mavjud. Barcha darslarga vaqtida keling!'}
              {user?.role === 'director' && 'Maktab statistikasi va hisobotlaringiz tayyor'}
            </p>
          </div>
          <div className="text-6xl opacity-50">
            {user?.role === 'teacher' && '👨‍🏫'}
            {user?.role === 'student' && '🎒'}
            {user?.role === 'director' && '👔'}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsLoading ? (
          <div className="col-span-4 flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            <StatCard
              title={t.totalStudents}
              value={stats.totalStudents || "1,234"}
              icon={<Users className="h-6 w-6 text-white" />}
              trend="+5.2% dan o'tgan oy"
              color="bg-blue-500"
            />
            <StatCard
              title={t.presentToday}
              value={stats.totalStudents ? Math.floor(stats.totalStudents * 0.937) : "1,156"}
              icon={<CheckCircle className="h-6 w-6 text-white" />}
              trend={`${stats.attendanceRate || 93.7}% qatnashuv`}
              color="bg-green-500"
            />
            <StatCard
              title={t.absentToday}
              value={stats.totalStudents ? Math.floor(stats.totalStudents * 0.063) : "78"}
              icon={<XCircle className="h-6 w-6 text-white" />}
              trend="-2.1% dan kecha"
              color="bg-red-500"
            />
            <StatCard
              title={t.totalClasses}
              value={stats.totalClasses || "42"}
              icon={<BookOpen className="h-6 w-6 text-white" />}
              trend="6 ta yangi dars"
              color="bg-purple-500"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              {t.todaySchedule}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayClasses.map((class_) => (
                <div
                  key={class_.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
                >
                  <div className="flex-1">
                    <h3 className="text-gray-900 dark:text-white">{class_.subject}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {class_.time} • Xona: {class_.room}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500">
                      {class_.teacher}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(class_.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Attendance Chart */}
        <Card>
          <CardHeader>
            <CardTitle>{t.attendanceStats}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={attendanceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                    label={({ value }) => `${value}%`}
                  >
                    {attendanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {attendanceData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{item.name}</span>
                  </div>
                  <span className="text-sm text-gray-900 dark:text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Attendance Trend */}
      <Card>
        <CardHeader>
          <CardTitle>{t.weeklyAttendance}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis domain={[80, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="attendance"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions for Role */}
      {user?.role === 'teacher' && (
        <Card>
          <CardHeader>
            <CardTitle>Tezkor amallar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <h3 className="text-blue-900 dark:text-blue-300 mb-2">Davomat belgilash</h3>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  Bugungi darslar uchun davomat belgilang
                </p>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <h3 className="text-green-900 dark:text-green-300 mb-2">Dars qo'shish</h3>
                <p className="text-sm text-green-600 dark:text-green-400">
                  Yangi dars yoki mashg'ulot qo'shing
                </p>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                <h3 className="text-purple-900 dark:text-purple-300 mb-2">Xabar yuborish</h3>
                <p className="text-sm text-purple-600 dark:text-purple-400">
                  Ota-onalar yoki o'quvchilarga xabar yuboring
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};