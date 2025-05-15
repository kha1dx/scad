import { useState, useEffect } from 'react';

export type ScrollDirection = 'up' | 'down' | 'none';

export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>('none');
  const [lastScrollTop, setLastScrollTop] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > lastScrollTop) {
        setScrollDirection('down');
      } else if (scrollTop < lastScrollTop) {
        setScrollDirection('up');
      }
      
      setLastScrollTop(scrollTop);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollTop]);

  return scrollDirection;
}
