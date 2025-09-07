import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MessageSquare, Send, Paperclip, Mic, ExternalLink, Users, User } from 'lucide-react';
import { useApp } from './contexts/AppContext';
import { useTranslation } from './utils/translations';

interface Message {
  id: string;
  sender: string;
  senderRole: 'teacher' | 'student' | 'director';
  recipient: string;
  content: string;
  timestamp: string;
  type: 'text' | 'voice' | 'file';
  read: boolean;
}

export const Messages: React.FC = () => {
  const { user } = useApp();
  const t = useTranslation(useApp().language);
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [messageContent, setMessageContent] = useState('');
  const [messageType, setMessageType] = useState<'text' | 'voice' | 'file'>('text');

  // Mock messages data
  const messages: Message[] = [
    {
      id: '1',
      sender: 'Aziz Karimov',
      senderRole: 'teacher',
      recipient: '10-A sinf',
      content: 'Ertaga matematika fanidan nazorat ishi bo\'ladi. Tayyorlaning!',
      timestamp: '2025-01-08 14:30',
      type: 'text',
      read: true
    },
    {
      id: '2',
      sender: 'Direktor',
      senderRole: 'director',
      recipient: 'Barcha o\'qituvchilar',
      content: 'Ertaga soat 15:00 da pedagogik kengash bo\'ladi.',
      timestamp: '2025-01-08 12:15',
      type: 'text',
      read: false
    },
    {
      id: '3',
      sender: 'Noila Rahimova',
      senderRole: 'student',
      recipient: 'Kimyo o\'qituvchisi',
      content: 'Bugungi darsda tushunmagan masalalarni tushuntirib bering.',
      timestamp: '2025-01-08 10:45',
      type: 'text',
      read: true
    }
  ];

  const quickActions = [
    {
      title: 'Kundalik.com ga kiring',
      description: 'Onlayn darslar va topshiriqlar',
      icon: ExternalLink,
      color: 'bg-blue-500',
      action: () => window.open('https://kundalik.com', '_blank')
    },
    {
      title: 'Uy vazifalarini tekshiring',
      description: 'Bajarilmagan vazifalar ro\'yxati',
      icon: MessageSquare,
      color: 'bg-green-500',
      action: () => console.log('Check homework')
    },
    {
      title: 'Ota-onalarga xabar',
      description: 'Tezkor bildirishnoma yuborish',
      icon: Users,
      color: 'bg-purple-500',
      action: () => console.log('Send parent notification')
    }
  ];

  const sendMessage = () => {
    if (!messageContent.trim() || !selectedRecipient) return;
    
    console.log('Sending message:', {
      content: messageContent,
      recipient: selectedRecipient,
      type: messageType
    });
    
    setMessageContent('');
  };

  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'voice':
        return <Mic className="w-4 h-4 text-blue-600" />;
      case 'file':
        return <Paperclip className="w-4 h-4 text-green-600" />;
      default:
        return <MessageSquare className="w-4 h-4 text-gray-600" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'teacher':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'student':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'director':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl text-gray-900 dark:text-white">{t.messages}</h1>
        <p className="text-gray-600 dark:text-gray-400">
          O'qituvchilar, o'quvchilar va ota-onalar bilan muloqot qiling
        </p>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>{t.quickActions}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left"
              >
                <div className={`${action.color} p-3 rounded-lg`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white">{action.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {action.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Send Message */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Send className="h-5 w-5" />
              {t.sendMessage}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                Kimga yubormoqchisiz?
              </label>
              <Select value={selectedRecipient} onValueChange={setSelectedRecipient}>
                <SelectTrigger>
                  <SelectValue placeholder="Tanlang..." />
                </SelectTrigger>
                <SelectContent>
                  {user?.role === 'teacher' && (
                    <>
                      <SelectItem value="10-A">10-A sinf</SelectItem>
                      <SelectItem value="10-B">10-B sinf</SelectItem>
                      <SelectItem value="parents-10A">10-A ota-onalar</SelectItem>
                      <SelectItem value="all-teachers">Barcha o'qituvchilar</SelectItem>
                    </>
                  )}
                  {user?.role === 'student' && (
                    <>
                      <SelectItem value="class-teacher">Sinf rahbari</SelectItem>
                      <SelectItem value="math-teacher">Matematika o'qituvchisi</SelectItem>
                      <SelectItem value="director">Direktor</SelectItem>
                    </>
                  )}
                  {user?.role === 'director' && (
                    <>
                      <SelectItem value="all-teachers">Barcha o'qituvchilar</SelectItem>
                      <SelectItem value="all-students">Barcha o'quvchilar</SelectItem>
                      <SelectItem value="all-parents">Barcha ota-onalar</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                Xabar turi
              </label>
              <Select value={messageType} onValueChange={(value) => setMessageType(value as 'text' | 'voice' | 'file')}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">📝 Matn</SelectItem>
                  <SelectItem value="voice">🎤 Ovozli xabar</SelectItem>
                  <SelectItem value="file">📎 Fayl</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                Xabar matni
              </label>
              <Textarea
                placeholder="Xabaringizni yozing..."
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                rows={4}
              />
            </div>

            <Button
              onClick={sendMessage}
              disabled={!messageContent.trim() || !selectedRecipient}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              <Send className="w-4 h-4 mr-2" />
              Yuborish
            </Button>
          </CardContent>
        </Card>

        {/* Message History */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Xabarlar tarixi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`p-4 rounded-lg border ${message.read 
                    ? 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700' 
                    : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-900 dark:text-white">{message.sender}</span>
                          <Badge className={getRoleColor(message.senderRole)}>
                            {t[message.senderRole as keyof typeof t]}
                          </Badge>
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          → {message.recipient}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getMessageIcon(message.type)}
                      <span className="text-xs text-gray-500">
                        {message.timestamp}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-800 dark:text-gray-200 ml-11">
                    {message.content}
                  </p>
                  {!message.read && (
                    <div className="ml-11 mt-2">
                      <Badge className="bg-blue-600 text-white">Yangi</Badge>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Bildirishnoma sozlamalari</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-gray-900 dark:text-white">Push bildirishnomalar</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Yangi xabarlar</span>
                  <button className="w-12 h-6 bg-blue-600 rounded-full relative">
                    <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Dars eslatmalari</span>
                  <button className="w-12 h-6 bg-blue-600 rounded-full relative">
                    <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Uy vazifalari</span>
                  <button className="w-12 h-6 bg-gray-300 rounded-full relative">
                    <div className="w-5 h-5 bg-white rounded-full absolute left-0.5 top-0.5"></div>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-gray-900 dark:text-white">Email bildirishnomalar</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Haftalik hisobot</span>
                  <button className="w-12 h-6 bg-blue-600 rounded-full relative">
                    <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Muhim e'lonlar</span>
                  <button className="w-12 h-6 bg-blue-600 rounded-full relative">
                    <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};