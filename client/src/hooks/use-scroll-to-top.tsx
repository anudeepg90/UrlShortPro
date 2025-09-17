import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { forceScrollToTop } from '@/lib/navigation';

export const useScrollToTop = () => {
  const [location] = useLocation();

  useEffect(() => {
    // Force scroll to top whenever the location changes
    forceScrollToTop();
  }, [location]);
};

export default useScrollToTop;
