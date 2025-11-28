import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Footer from './Footer';
import ThemeCustomizer from './ThemeCustomizer';

interface VerticalLayoutProps {
  title?: string;
}

const VerticalLayout: React.FC<VerticalLayoutProps> = ({ title }) => {
  return (
    <div className="wrapper">
      {/* Sidebar / Sidenav */}
      <div className="left-sidebar">
        <Sidebar />
      </div>

      {/* Topbar */}
      <Topbar title={title} />

      {/* Page Content */}
      <div className="page-content">
        <div className="page-container">
          <Outlet />
        </div>

        {/* Footer */}
        <Footer />
      </div>

      {/* Theme Customizer */}
      <ThemeCustomizer />
    </div>
  );
};

export default VerticalLayout;
