import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeConfig } from '@/types';

interface ThemeContextType {
  config: ThemeConfig;
  updateConfig: (updates: Partial<ThemeConfig>) => void;
  resetConfig: () => void;
  toggleTheme: () => void;
}

const defaultConfig: ThemeConfig = {
  theme: 'light',
  layoutMode: 'fluid',
  topbarColor: 'light',
  menuColor: 'dark',
  sidenavSize: 'default',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = 'adminto-theme-config';

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<ThemeConfig>(() => {
    const savedConfig = localStorage.getItem(STORAGE_KEY);
    if (savedConfig) {
      try {
        return { ...defaultConfig, ...JSON.parse(savedConfig) };
      } catch {
        return defaultConfig;
      }
    }
    return defaultConfig;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));

    // Apply theme to document
    document.documentElement.setAttribute('data-bs-theme', config.theme);
    document.documentElement.setAttribute('data-layout-mode', config.layoutMode);
    document.documentElement.setAttribute('data-topbar-color', config.topbarColor);
    document.documentElement.setAttribute('data-menu-color', config.menuColor);
    document.documentElement.setAttribute('data-sidenav-size', config.sidenavSize);
  }, [config]);

  const updateConfig = (updates: Partial<ThemeConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const resetConfig = () => {
    setConfig(defaultConfig);
  };

  const toggleTheme = () => {
    setConfig(prev => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  };

  return (
    <ThemeContext.Provider value={{ config, updateConfig, resetConfig, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;
