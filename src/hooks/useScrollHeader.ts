import { useEffect } from 'react';

export const useScrollHeader = (headerId: string = 'header') => {
  useEffect(() => {
    const header = document.getElementById(headerId);
    if (!header) return;

    const handleScroll = () => {
      if (window.scrollY >= 25) {
        header.classList.add('topbar-active');
      } else {
        header.classList.remove('topbar-active');
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [headerId]);
};
