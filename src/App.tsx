import React, { useState } from 'react';
import { AppProvider, useApp } from './components/contexts/AppContext';
import { AuthPage } from './components/AuthPage';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Schedule } from './components/Schedule';
import { Attendance } from './components/Attendance';
import { Messages } from './components/Messages';
import { Reports } from './components/Reports';
import { Settings } from './components/Settings';
import { Toaster } from './components/ui/sonner';
import { NotificationManager } from './components/NotificationManager';
import { motion } from 'framer-motion';
import './index.css';

// 👤 Asosiy content
const AppContent: React.FC = () => {
  const { isAuthenticated } = useApp();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'schedule':
        return <Schedule />;
      case 'attendance':
        return <Attendance />;
      case 'messages':
        return <Messages />;
      case 'reports':
        return <Reports />;
      case 'settings':
      case 'profile':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderCurrentPage()}
    </Layout>
  );
};

// 👑 Root App
export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        {/* 🔔 DEMO rejimi banneri */}
        <div className="overflow-hidden bg-yellow-400 text-black py-2 font-semibold">
          <motion.div
            className="whitespace-nowrap"
            initial={{ x: "100%" }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 18, // qancha tez yurishini sozlash
              ease: "linear",
              repeat: Infinity, // cheksiz takrorlanadi
            }}
          >
            🚧 Sayt DEMO rejimda ishlamoqda
          </motion.div>
        </div>

        <AppContent />
        <NotificationManager />
        <Toaster />
      </div>
    </AppProvider>
  );
}
