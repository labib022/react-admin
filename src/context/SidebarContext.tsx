import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';

type SidenavSize = 'default' | 'condensed' | 'full' | 'sm-hover' | 'sm-hover-active';

interface SidebarContextType {
  sidenavSize: SidenavSize;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  changeSidenavSize: (size: SidenavSize) => void;
  toggleSmHover: () => void;
  closeSidebar: () => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export const SidebarProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [sidenavSize, setSidenavSize] = useState<SidenavSize>('default');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Initialize sidebar state on mount
  useEffect(() => {
    const html = document.documentElement;
    // On mobile, sidebar should be closed by default
    if (window.innerWidth < 768) {
      html.classList.remove('sidebar-enable');
    }
  }, []);

  const showBackdrop = useCallback(() => {
    const existingBackdrop = document.getElementById('custom-backdrop');
    if (existingBackdrop) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'custom-backdrop';
    backdrop.className = 'offcanvas-backdrop fade show';
    document.body.appendChild(backdrop);
    document.body.style.overflow = 'hidden';
    
    if (window.innerWidth > 767) {
      document.body.style.paddingRight = '15px';
    }

    backdrop.addEventListener('click', () => {
      const html = document.documentElement;
      html.classList.remove('sidebar-enable');
      setIsSidebarOpen(false);
      hideBackdrop();
    });
  }, []);

  const hideBackdrop = useCallback(() => {
    const backdrop = document.getElementById('custom-backdrop');
    if (backdrop) {
      document.body.removeChild(backdrop);
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
  }, []);

  const changeSidenavSize = useCallback((size: SidenavSize) => {
    const html = document.documentElement;
    html.setAttribute('data-sidenav-size', size);
    setSidenavSize(size);
  }, []);

  const toggleSidebar = useCallback(() => {
    const html = document.documentElement;
    const currentSize = html.getAttribute('data-sidenav-size') as SidenavSize || 'default';
    const windowWidth = window.innerWidth;

    // Desktop: Change sidebar size (default -> condensed or condensed -> default)
    if (windowWidth >= 1140) {
      if (currentSize === 'condensed') {
        changeSidenavSize('default');
      } else {
        changeSidenavSize('condensed');
      }
    }
    // Mobile/Tablet: Toggle sidebar visibility with sidebar-enable class
    else {
      html.classList.toggle('sidebar-enable');
      const isNowOpen = html.classList.contains('sidebar-enable');
      setIsSidebarOpen(isNowOpen);

      if (isNowOpen) {
        showBackdrop();
      } else {
        hideBackdrop();
      }
    }
  }, [isSidebarOpen, sidenavSize, showBackdrop, hideBackdrop, changeSidenavSize]);

  const toggleSmHover = useCallback(() => {
    const html = document.documentElement;
    const currentSize = html.getAttribute('data-sidenav-size') as SidenavSize || 'default';
    
    if (currentSize === 'sm-hover-active') {
      changeSidenavSize('sm-hover');
    } else {
      changeSidenavSize('sm-hover-active');
    }
  }, [changeSidenavSize]);

  const closeSidebar = useCallback(() => {
    const html = document.documentElement;
    html.classList.remove('sidebar-enable');
    setIsSidebarOpen(false);
    hideBackdrop();
  }, [hideBackdrop]);

  return (
    <SidebarContext.Provider
      value={{
        sidenavSize,
        isSidebarOpen,
        toggleSidebar,
        changeSidenavSize,
        toggleSmHover,
        closeSidebar,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};

export const useSidebarContext = (): SidebarContextType => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebarContext must be used within a SidebarProvider');
  }
  return context;
};

export default SidebarContext;
