import { useEffect } from 'react';
import { toast } from 'sonner@2.0.3';
import { useApp } from './contexts/AppContext';

export const NotificationManager: React.FC = () => {
  const { user } = useApp();

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // Mock real-time notifications
    const interval = setInterval(() => {
      if (user && Math.random() > 0.8) {
        const notifications = [
          'Yangi dars qo\'shildi: Matematika (10:00)',
          'Diqqat: Ertaga nazorat ishi bo\'ladi',
          'Davomat belgilash kerak: Fizika darsi',
          'Yangi xabar: Maktab direktori'
        ];
        
        const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
        
        toast.info(randomNotification, {
          duration: 5000,
          position: 'top-right'
        });

        // Show browser notification if permission granted
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('SchoolApp', {
            body: randomNotification,
            icon: '/favicon.ico'
          });
        }
      }
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [user]);

  return null;
};