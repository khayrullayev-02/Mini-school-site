import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Download, FileText, FileSpreadsheet, Calendar, TrendingUp, Users, GraduationCap } from 'lucide-react';
import { useApp } from './contexts/AppContext';
import { useTranslation } from './utils/translations';

interface StudentReport {
  id: string;
  name: string;
  class: string;
  overallAttendance: number;
  missedClasses: number;
  subjects: {
    name: string;
    attendance: number;
    missed: number;
  }[];
}

export const Reports: React.FC = () => {
  const { user } = useApp();
  const t = useTranslation(useApp().language);
  const [selectedPeriod, setSelectedPeriod] = useState('this-month');
  const [selectedClass, setSelectedClass] = useState('all');

  // Mock data
  const studentReports: StudentReport[] = [
    {
      id: '1',
      name: 'Aziza Karimova',
      class: '10-A',
      overallAttendance: 92,
      missedClasses: 4,
      subjects: [
        { name: 'Matematika', attendance: 95, missed: 2 },
        { name: 'Fizika', attendance: 88, missed: 3 },
        { name: 'Kimyo', attendance: 93, missed: 2 }
      ]
    },
    {
      id: '2',
      name: 'Bobur Alimov',
      class: '10-A',
      overallAttendance: 85,
      missedClasses: 8,
      subjects: [
        { name: 'Matematika', attendance: 82, missed: 5 },
        { name: 'Fizika', attendance: 90, missed: 2 },
        { name: 'Kimyo', attendance: 83, missed: 4 }
      ]
    },
    {
      id: '3',
      name: 'Diyor Rahimov',
      class: '10-A',
      overallAttendance: 78,
      missedClasses: 12,
      subjects: [
        { name: 'Matematika', attendance: 75, missed: 6 },
        { name: 'Fizika', attendance: 80, missed: 4 },
        { name: 'Kimyo', attendance: 79, missed: 5 }
      ]
    }
  ];

  const monthlyData = [
    { month: 'Sen', attendance: 92, students: 1200 },
    { month: 'Okt', attendance: 88, students: 1180 },
    { month: 'Noy', attendance: 94, students: 1220 },
    { month: 'Dek', attendance: 87, students: 1150 },
    { month: 'Yan', attendance: 91, students: 1200 }
  ];

  const classComparison = [
    { class: '10-A', attendance: 92, color: '#3b82f6' },
    { class: '10-B', attendance: 89, color: '#10b981' },
    { class: '11-A', attendance: 94, color: '#f59e0b' },
    { class: '11-B', attendance: 87, color: '#ef4444' }
  ];

  const subjectAttendance = [
    { subject: 'Matematika', present: 85, absent: 15 },
    { subject: 'Fizika', present: 78, absent: 22 },
    { subject: 'Kimyo', present: 82, absent: 18 },
    { subject: 'Biologiya', present: 88, absent: 12 },
    { subject: 'Tarix', present: 91, absent: 9 }
  ];

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
    if (percentage >= 80) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300';
    return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300';
  };

  const exportToPDF = () => {
    console.log('Exporting to PDF...');
    // Mock PDF export
  };

  const exportToExcel = () => {
    console.log('Exporting to Excel...');
    // Mock Excel export
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-gray-900 dark:text-white">{t.reports}</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Davomat hisobotlari va statistik ma'lumotlar
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            onClick={exportToPDF} 
            variant="outline" 
            className="flex items-center gap-2"
          >
            <FileText className="w-4 h-4" />
            {t.exportPDF}
          </Button>
          <Button 
            onClick={exportToExcel} 
            variant="outline" 
            className="flex items-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            {t.exportExcel}
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                Vaqt davri
              </label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="this-week">Shu hafta</SelectItem>
                  <SelectItem value="this-month">Shu oy</SelectItem>
                  <SelectItem value="this-quarter">Shu chorak</SelectItem>
                  <SelectItem value="this-year">Shu yil</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1">
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                Sinf
              </label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Barcha sinflar</SelectItem>
                  <SelectItem value="10-A">10-A sinf</SelectItem>
                  <SelectItem value="10-B">10-B sinf</SelectItem>
                  <SelectItem value="11-A">11-A sinf</SelectItem>
                  <SelectItem value="11-B">11-B sinf</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Umumiy qatnashuv</p>
                <p className="text-2xl text-green-600">89.5%</p>
                <p className="text-xs text-green-600 mt-1">+2.3% o'tgan oyga nisbatan</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Jami o'quvchilar</p>
                <p className="text-2xl text-gray-900 dark:text-white">1,234</p>
                <p className="text-xs text-blue-600 mt-1">4 ta yangi o'quvchi</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Eng yaxshi sinf</p>
                <p className="text-2xl text-green-600">11-A</p>
                <p className="text-xs text-green-600 mt-1">94% qatnashuv</p>
              </div>
              <GraduationCap className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Jami darslar</p>
                <p className="text-2xl text-gray-900 dark:text-white">156</p>
                <p className="text-xs text-blue-600 mt-1">Shu oy davomida</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Attendance Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Oylik qatnashuv tendensiyasi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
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

        {/* Class Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>Sinflar bo'yicha taqqoslash</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classComparison}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="class" />
                  <YAxis domain={[80, 100]} />
                  <Tooltip />
                  <Bar dataKey="attendance" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subject-wise Attendance */}
      <Card>
        <CardHeader>
          <CardTitle>Fanlar bo'yicha qatnashuv</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectAttendance} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="subject" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="present" stackId="a" fill="#10b981" radius={[0, 4, 4, 0]} />
                <Bar dataKey="absent" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Student Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle>{t.attendanceReport}</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>O'quvchi</TableHead>
                <TableHead>Sinf</TableHead>
                <TableHead>{t.overallAttendance}</TableHead>
                <TableHead>{t.missedClasses}</TableHead>
                <TableHead>Eng past fan</TableHead>
                <TableHead>Holat</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentReports.map((student) => {
                const lowestSubject = student.subjects.reduce((min, subject) => 
                  subject.attendance < min.attendance ? subject : min
                );
                
                return (
                  <TableRow key={student.id}>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.class}</TableCell>
                    <TableCell>
                      <Badge className={getAttendanceColor(student.overallAttendance)}>
                        {student.overallAttendance}%
                      </Badge>
                    </TableCell>
                    <TableCell>{student.missedClasses}</TableCell>
                    <TableCell>
                      {lowestSubject.name} ({lowestSubject.attendance}%)
                    </TableCell>
                    <TableCell>
                      {student.overallAttendance >= 90 && (
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                          A'lo
                        </Badge>
                      )}
                      {student.overallAttendance >= 80 && student.overallAttendance < 90 && (
                        <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                          Yaxshi
                        </Badge>
                      )}
                      {student.overallAttendance < 80 && (
                        <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
                          E'tibor kerak
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Detailed Analysis */}
      <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <CardHeader>
          <CardTitle className="text-blue-900 dark:text-blue-300">
            Tahlil va tavsiyalar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-blue-900 dark:text-blue-300 mb-3">Ijobiy tendensiyalar</h3>
              <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-400">
                <li>✅ Umumiy qatnashuv 2.3% oshgan</li>
                <li>✅ 11-A sinfi eng yuqori ko'rsatkichga erishgan</li>
                <li>✅ Biologiya fani bo'yicha qatnashuv yaxshilangan</li>
                <li>✅ Yuz tanish texnologiyasi samaradorlikni oshirgan</li>
              </ul>
            </div>
            <div>
              <h3 className="text-blue-900 dark:text-blue-300 mb-3">E'tibor kerak</h3>
              <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-400">
                <li>⚠️ Fizika fani bo'yicha qatnashuv past</li>
                <li>⚠️ 3 ta o'quvchi 80% dan past ko'rsatkich</li>
                <li>⚠️ Juma kunlari qatnashuv kamayadi</li>
                <li>⚠️ Qish oylarida qatnashuv pasayish tendensiyasi</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};