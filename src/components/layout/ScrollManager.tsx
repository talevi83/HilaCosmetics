import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAccessibility } from '../../context/AccessibilityContext';

export const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  const { effectiveReduceMotion } = useAccessibility();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const attemptScroll = () => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({
            behavior: effectiveReduceMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      };

      const timer = window.setTimeout(attemptScroll, 80);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({
      top: 0,
      behavior: effectiveReduceMotion ? 'auto' : 'smooth',
    });
  }, [pathname, hash, effectiveReduceMotion]);

  return null;
};
