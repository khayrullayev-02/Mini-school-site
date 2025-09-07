import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Settings as SettingsIcon, Moon, Sun, Globe, Lock, User, Bell, Smartphone, Shield, LogOut } from 'lucide-react';
import { useApp } from './contexts/AppContext';
import { useTranslation } from './utils/translations';

export const Settings: React.FC = () => {
  const { user, logout, isDarkMode, toggleDarkMode, language, setLanguage } = useApp();
  const t = useTranslation(language);
  
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notifications, setNotifications] = useState({
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false,
    attendanceReminders: true,
    scheduleUpdates: true,
    messageNotifications: true
  });

  const [faceRecognition, setFaceRecognition] = useState({
    enabled: true,
    autoApprove: false,
    confidenceThreshold: 85
  });

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Yangi parollar mos kelmaydi!');
      return;
    }
    console.log('Password change request:', passwordForm);
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleProfileUpdate = () => {
    console.log('Profile update requested');
  };

  const resetFaceData = () => {
    console.log('Face recognition data reset');
  };

  const exportData = () => {
    console.log('Data export requested');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl text-gray-900 dark:text-white">{t.settings}</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Profilingiz va ilova sozlamalarini boshqaring
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Settings */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              {t.profile}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center space-y-4">
              <Avatar className="h-24 w-24">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="text-2xl">
                  {user?.name?.charAt(0) || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="text-center">
                <h3 className="text-gray-900 dark:text-white">{user?.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t[user?.role as keyof typeof t]}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">{user?.email}</p>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <div>
                <Label htmlFor="name">{t.name}</Label>
                <Input id="name" defaultValue={user?.name} />
              </div>
              <div>
                <Label htmlFor="phone">{t.phone}</Label>
                <Input id="phone" defaultValue={user?.phone} />
              </div>
              <div>
                <Label htmlFor="email">{t.email}</Label>
                <Input id="email" type="email" defaultValue={user?.email} />
              </div>
            </div>

            <Button onClick={handleProfileUpdate} className="w-full">
              {t.update}
            </Button>
          </CardContent>
        </Card>

        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Appearance Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="h-5 w-5" />
                Ko'rinish sozlamalari
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {isDarkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                  <div>
                    <p className="text-gray-900 dark:text-white">
                      {isDarkMode ? t.darkMode : t.lightMode}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Interfeys mavzusini o'zgartiring
                    </p>
                  </div>
                </div>
                <Switch checked={isDarkMode} onCheckedChange={toggleDarkMode} />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5" />
                  <div>
                    <p className="text-gray-900 dark:text-white">{t.language}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Interfeys tilini tanlang
                    </p>
                  </div>
                </div>
                <Select value={language} onValueChange={(value) => setLanguage(value as 'uz' | 'ru' | 'en')}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="uz">O'zbek</SelectItem>
                    <SelectItem value="ru">Русский</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Bildirishnoma sozlamalari
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900 dark:text-white">Push bildirishnomalar</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Brauzer orqali bildirishnomalar
                  </p>
                </div>
                <Switch 
                  checked={notifications.pushNotifications}
                  onCheckedChange={(checked) => 
                    setNotifications({...notifications, pushNotifications: checked})
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900 dark:text-white">Email bildirishnomalar</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Elektron pochta orqali xabarlar
                  </p>
                </div>
                <Switch 
                  checked={notifications.emailNotifications}
                  onCheckedChange={(checked) => 
                    setNotifications({...notifications, emailNotifications: checked})
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900 dark:text-white">SMS bildirishnomalar</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Telefon orqali SMS xabarlar
                  </p>
                </div>
                <Switch 
                  checked={notifications.smsNotifications}
                  onCheckedChange={(checked) => 
                    setNotifications({...notifications, smsNotifications: checked})
                  }
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900 dark:text-white">Davomat eslatmalari</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Dars boshlanishidan oldin eslatma
                  </p>
                </div>
                <Switch 
                  checked={notifications.attendanceReminders}
                  onCheckedChange={(checked) => 
                    setNotifications({...notifications, attendanceReminders: checked})
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900 dark:text-white">Jadval yangilanishi</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Dars jadvali o'zgarganda xabar berish
                  </p>
                </div>
                <Switch 
                  checked={notifications.scheduleUpdates}
                  onCheckedChange={(checked) => 
                    setNotifications({...notifications, scheduleUpdates: checked})
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Face Recognition Settings */}
          {user?.role === 'student' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5" />
                  Yuz tanish sozlamalari
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-900 dark:text-white">Yuz tanishni yoqish</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Avtomatik davomat belgilash uchun
                    </p>
                  </div>
                  <Switch 
                    checked={faceRecognition.enabled}
                    onCheckedChange={(checked) => 
                      setFaceRecognition({...faceRecognition, enabled: checked})
                    }
                  />
                </div>

                {faceRecognition.enabled && (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-900 dark:text-white">Avtomatik tasdiqlash</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Yuqori ishonch darajasida avtomatik tasdiqlash
                        </p>
                      </div>
                      <Switch 
                        checked={faceRecognition.autoApprove}
                        onCheckedChange={(checked) => 
                          setFaceRecognition({...faceRecognition, autoApprove: checked})
                        }
                      />
                    </div>

                    <div>
                      <Label>Ishonch darajasi: {faceRecognition.confidenceThreshold}%</Label>
                      <input
                        type="range"
                        min="70"
                        max="99"
                        value={faceRecognition.confidenceThreshold}
                        onChange={(e) => 
                          setFaceRecognition({
                            ...faceRecognition, 
                            confidenceThreshold: parseInt(e.target.value)
                          })
                        }
                        className="w-full mt-2"
                      />
                    </div>

                    <Button variant="outline" onClick={resetFaceData} className="w-full">
                      Yuz ma'lumotlarini qayta skanerlash
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          )}

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Xavfsizlik
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                  <Label htmlFor="currentPassword">{t.currentPassword}</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({
                      ...passwordForm, 
                      currentPassword: e.target.value
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="newPassword">{t.newPassword}</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({
                      ...passwordForm, 
                      newPassword: e.target.value
                    })}
                  />
                </div>
                <div>
                  <Label htmlFor="confirmPassword">{t.confirmPassword}</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({
                      ...passwordForm, 
                      confirmPassword: e.target.value
                    })}
                  />
                </div>
                <Button type="submit" className="w-full">
                  {t.changePassword}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Data & Privacy */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Ma'lumotlar va maxfiylik
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h3 className="text-gray-900 dark:text-white mb-2">Ma'lumotlaringiz xavfsiz</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Barcha shaxsiy ma'lumotlar shifrlangan va mahalliy serverda saqlanadi. 
                  Yuz tanish ma'lumotlari faqat davomat maqsadida ishlatiladi.
                </p>
              </div>
              
              <Button variant="outline" onClick={exportData} className="w-full">
                Ma'lumotlarni yuklab olish
              </Button>
              
              <div className="text-center">
                <Button 
                  variant="destructive" 
                  onClick={logout}
                  className="flex items-center gap-2"
                >
                  <LogOut className="h-4 w-4" />
                  {t.logout}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* App Info */}
      <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎓</span>
            </div>
            <h3 className="text-blue-900 dark:text-blue-300 mb-2">SchoolApp v2.1.0</h3>
            <p className="text-sm text-blue-700 dark:text-blue-400 mb-4">
              Maktab boshqaruv tizimi - Dars jadvali va davomat nazorati
            </p>
            <div className="flex justify-center gap-4 text-xs text-blue-600 dark:text-blue-400">
              <span>© 2025 SchoolApp</span>
              <span>•</span>
              <span>Texnik yordam: +998 90 123 45 67</span>
              <span>•</span>
              <span>info@schoolapp.uz</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};