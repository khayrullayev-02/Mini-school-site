import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'teacher' | 'student' | 'director';
  avatar?: string;
  phone?: string;
  subjects?: string[];
  class?: string;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  language: 'uz' | 'ru' | 'en';
  setLanguage: (lang: 'uz' | 'ru' | 'en') => void;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: string) => Promise<boolean>;
  register: (userData: Partial<User> & { password: string }) => Promise<boolean>;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<'uz' | 'ru' | 'en'>('uz');

  useEffect(() => {
    // Load saved preferences from localStorage
    const savedTheme = localStorage.getItem('darkMode');
    const savedLanguage = localStorage.getItem('language');
    const savedUser = localStorage.getItem('user');

    if (savedTheme) {
      setIsDarkMode(savedTheme === 'true');
    }
    if (savedLanguage) {
      setLanguage(savedLanguage as 'uz' | 'ru' | 'en');
    }
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    // Apply dark mode class to document
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', isDarkMode.toString());
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const login = async (email: string, password: string, role: string): Promise<boolean> => {
    try {
      // Try to authenticate with Supabase server
      const response = await fetch('/functions/v1/make-server-82ca0507/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password, role })
      });

      if (response.ok) {
        const { user: userProfile, access_token } = await response.json();
        setUser(userProfile);
        localStorage.setItem('user', JSON.stringify(userProfile));
        if (access_token) {
          localStorage.setItem('access_token', access_token);
        }
        return true;
      }
    } catch (error) {
      console.error('API login failed:', error);
    }

    // Fallback to mock authentication for demo
    if (email && password) {
      const mockUser: User = {
        id: '1',
        name: email === 'teacher@test.com' ? 'Aziz Karimov' : 
              email === 'student@test.com' ? 'Noila Rahimova' :
              'Dilshod Umarov',
        email,
        role: role as 'teacher' | 'student' | 'director',
        avatar: 'https://images.unsplash.com/photo-1544717305-2782549b5136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzdHVkZW50JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU3MjM2NjMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        phone: '+998901234567',
        subjects: role === 'teacher' ? ['Matematika', 'Fizika'] : undefined,
        class: role === 'student' ? '10-A sinf' : undefined
      };
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      return true;
    }
    return false;
  };

  const register = async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    try {
      const response = await fetch('/functions/v1/make-server-82ca0507/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });

      if (response.ok) {
        const { user: newUser } = await response.json();
        setUser(newUser);
        localStorage.setItem('user', JSON.stringify(newUser));
        
        // Automatically login after registration
        return await login(userData.email!, userData.password, userData.role!);
      }
      return false;
    } catch (error) {
      console.error('Registration failed:', error);
      // Fallback to mock registration for demo
      if (userData.email && userData.password && userData.name && userData.role) {
        const newUser: User = {
          id: Date.now().toString(),
          name: userData.name,
          email: userData.email,
          role: userData.role,
          avatar: userData.avatar,
          phone: userData.phone,
          subjects: userData.subjects,
          class: userData.class
        };
        setUser(newUser);
        localStorage.setItem('user', JSON.stringify(newUser));
        return true;
      }
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('access_token');
  };

  const value: AppContextType = {
    user,
    setUser,
    isDarkMode,
    toggleDarkMode,
    language,
    setLanguage,
    isAuthenticated: !!user,
    login,
    register,
    logout
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};