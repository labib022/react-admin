import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import { LayoutProvider } from '@/context/LayoutContext';
import { SidebarProvider } from '@/context/SidebarContext';
import AppRoutes from '@/routes';

// Import SimpleBar CSS
import 'simplebar-react/dist/simplebar.min.css';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <SidebarProvider>
          <LayoutProvider>
            <AppRoutes />
          </LayoutProvider>
        </SidebarProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
