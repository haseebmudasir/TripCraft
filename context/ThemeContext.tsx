import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { THEMES } from '../constants/colors';

interface ThemeContextType {
  theme: typeof THEMES[keyof typeof THEMES];
  themeName: string;
  changeTheme: (name: string) => Promise<void>;
  loading: boolean;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [themeName, setThemeName] = useState('navy');
  const [loading, setLoading] = useState(true);

  const theme = THEMES[themeName as keyof typeof THEMES];

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('TRIPCRAFT_THEME');
      if (savedTheme && THEMES[savedTheme as keyof typeof THEMES]) {
        setThemeName(savedTheme);
      }
    } catch (error) {
      console.log('Theme load error:', error);
    } finally {
      setLoading(false);
    }
  };

  const changeTheme = async (name: string) => {
    try {
      setThemeName(name);
      await AsyncStorage.setItem('TRIPCRAFT_THEME', name);
    } catch (error) {
      console.log('Theme save error:', error);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, themeName, changeTheme, loading }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
};
