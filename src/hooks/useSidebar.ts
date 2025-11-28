import { useState, useCallback } from 'react';

type SidenavSize = 'default' | 'condensed' | 'full' | 'sm-hover' | 'sm-hover-active';

export const useSidebar = () => {
  const [sidenavSize, setSidenavSize] = useState<SidenavSize>('default');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = useCallback(() => {
    const html = document.documentElement;
    const currentSize = html.getAttribute('data-sidenav-size') as SidenavSize || 'default';
    
    // Toggle sidebar enable class
    html.classList.toggle('sidebar-enable');
    setIsSidebarOpen(!isSidebarOpen);

    // Handle different sidebar sizes
    if (currentSize === 'full') {
      // Show/hide backdrop for full sidebar
      if (!isSidebarOpen) {
        showBackdrop();
      } else {
        hideBackdrop();
      }
    } else if (currentSize === 'condensed') {
      // Toggle between condensed and default
      changeSidenavSize(isSidebarOpen ? 'condensed' : 'default');
    }
  }, [isSidebarOpen]);

  const changeSidenavSize = useCallback((size: SidenavSize) => {
    const html = document.documentElement;
    html.setAttribute('data-sidenav-size', size);
    setSidenavSize(size);
  }, []);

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
  }, []);

  const showBackdrop = () => {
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
  };

  const hideBackdrop = () => {
    const backdrop = document.getElementById('custom-backdrop');
    if (backdrop) {
      document.body.removeChild(backdrop);
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
  };

  return {
    sidenavSize,
    isSidebarOpen,
    toggleSidebar,
    changeSidenavSize,
    toggleSmHover,
    closeSidebar,
  };
};
