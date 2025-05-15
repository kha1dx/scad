import { useState, useEffect } from 'react';

/**
 * @typedef {'up' | 'down' | 'none'} ScrollDirection
 */

export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState(/** @type {ScrollDirection} */ ('none'));
  const [lastScrollTop, setLastScrollTop] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > lastScrollTop) {
        setScrollDirection(/** @type {ScrollDirection} */ ('down'));
      } else if (scrollTop < lastScrollTop) {
        setScrollDirection(/** @type {ScrollDirection} */ ('up'));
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
