import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, Plus, Camera } from 'lucide-react';
import { useApp } from './contexts/AppContext';
import { useTranslation } from './utils/translations';

interface ScheduleItem {
  id: string;
  date: string;
  subject: string;
  teacher: string;
  startTime: string;
  endTime: string;
  status: 'confirmed' | 'pending' | 'rejected';
  room: string;
  class?: string;
}

export const Schedule: React.FC = () => {
  const { user } = useApp();
  const t = useTranslation(useApp().language);
  const [selectedClass, setSelectedClass] = useState<ScheduleItem | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  // Mock schedule data
  const scheduleData: ScheduleItem[] = [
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
            <CheckCircle className="w-3 h-3 mr-1" />
            {t.confirmed}
          </Badge>
        );
      case 'pending':
        return (
          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
            <AlertCircle className="w-3 h-3 mr-1" />
            {t.pending}
          </Badge>
        );
      case 'rejected':
        return (
          <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
            <XCircle className="w-3 h-3 mr-1" />
            {t.rejected}
          </Badge>
        );
      default:
        return null;
    }
  };

  const handleConfirmClass = (classItem: ScheduleItem) => {
    setSelectedClass(classItem);
    setShowConfirmDialog(true);
  };

  const confirmAttendance = () => {
    // Mock face recognition confirmation
    console.log('Attendance confirmed for:', selectedClass?.subject);
    setShowConfirmDialog(false);
    setSelectedClass(null);
  };

  const WeeklyView = () => {
    const days = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
    const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00'];
    
    return (
      <div className="grid grid-cols-7 gap-2">
        <div className="p-2"></div>
        {days.map((day) => (
          <div key={day} className="p-2 text-center text-sm text-gray-600 dark:text-gray-400 border-b">
            {day}
          </div>
        ))}
        
        {timeSlots.map((time) => (
          <React.Fragment key={time}>
            <div className="p-2 text-sm text-gray-600 dark:text-gray-400 border-r">
              {time}
            </div>
            {days.map((day, index) => {
              const classForSlot = scheduleData.find(item => 
                item.startTime === time && 
                new Date(item.date).getDay() === (index + 1) % 7
              );
              
              return (
                <div key={`${day}-${time}`} className="p-1 border border-gray-100 dark:border-gray-800 min-h-16">
                  {classForSlot && (
                    <div 
                      className="bg-blue-100 dark:bg-blue-900 p-2 rounded text-xs cursor-pointer hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                      onClick={() => user?.role === 'student' && handleConfirmClass(classForSlot)}
                    >
                      <div className="text-blue-900 dark:text-blue-100">{classForSlot.subject}</div>
                      <div className="text-blue-700 dark:text-blue-300">{classForSlot.room}</div>
                      {user?.role === 'student' && (
                        <div className="mt-1">
                          {getStatusBadge(classForSlot.status)}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-gray-900 dark:text-white">{t.schedule}</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {user?.role === 'student' && 'Darslaringizni ko\'ring va qatnashishni tasdiqlang'}
            {user?.role === 'teacher' && 'Dars jadvalingizni boshqaring'}
            {user?.role === 'director' && 'Barcha darslar jadvali'}
          </p>
        </div>
        {user?.role === 'teacher' && (
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            {t.addClass}
          </Button>
        )}
      </div>

      {/* Schedule Views */}
      <Tabs defaultValue="weekly" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="weekly">{t.weeklyView}</TabsTrigger>
          <TabsTrigger value="daily">{t.dailyView}</TabsTrigger>
        </TabsList>

        <TabsContent value="weekly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Haftalik jadval
              </CardTitle>
            </CardHeader>
            <CardContent>
              <WeeklyView />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="daily" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Bugungi darslar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.subject}</TableHead>
                    <TableHead>{t.teacher}</TableHead>
                    <TableHead>{t.startTime}</TableHead>
                    <TableHead>{t.endTime}</TableHead>
                    <TableHead>Xona</TableHead>
                    <TableHead>{t.status}</TableHead>
                    {user?.role === 'student' && <TableHead>Amallar</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scheduleData
                    .filter(item => item.date === '2025-01-08') // Today's classes
                    .map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.subject}</TableCell>
                      <TableCell>{item.teacher}</TableCell>
                      <TableCell>{item.startTime}</TableCell>
                      <TableCell>{item.endTime}</TableCell>
                      <TableCell>{item.room}</TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                      {user?.role === 'student' && (
                        <TableCell>
                          {item.status === 'pending' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleConfirmClass(item)}
                              className="text-blue-600 border-blue-600 hover:bg-blue-50"
                            >
                              {t.confirm}
                            </Button>
                          )}
                        </TableCell>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Attendance Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Darsga qatnashishni tasdiqlang</DialogTitle>
            <DialogDescription>
              {selectedClass?.subject} darsiga qatnashishingizni tasdiqlash uchun yuzingizni skanerlang
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-8 text-center">
              <Camera className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                Kamera tasviri bu yerda ko'rinadi
              </p>
              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  💡 Yuz tanish texnologiyasi yordamida avtomatik davomat
                </p>
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h4 className="text-gray-900 dark:text-white mb-2">Dars ma'lumotlari:</h4>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <p><span className="text-gray-900 dark:text-white">Fan:</span> {selectedClass?.subject}</p>
                <p><span className="text-gray-900 dark:text-white">O'qituvchi:</span> {selectedClass?.teacher}</p>
                <p><span className="text-gray-900 dark:text-white">Vaqt:</span> {selectedClass?.startTime} - {selectedClass?.endTime}</p>
                <p><span className="text-gray-900 dark:text-white">Xona:</span> {selectedClass?.room}</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button 
                onClick={confirmAttendance}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="w-4 h-4 mr-2" />
                {t.confirm}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowConfirmDialog(false)}
                className="flex-1"
              >
                {t.cancel}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};