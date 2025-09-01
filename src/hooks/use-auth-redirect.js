import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { onAuthStateChange } from '@/services/authService';

// Hook to handle authentication redirects
export const useAuthRedirect = (requireAuth = false) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChange((user) => {
      if (requireAuth && !user) {
        // User needs to be authenticated but isn't - redirect to login
        navigate('/login', { 
          state: { from: location },
          replace: true 
        });
      }
    });

    return () => unsubscribe();
  }, [navigate, location, requireAuth]);
};

// Helper function to get redirect path
export const getRedirectPath = (location) => {
  return location.state?.from?.pathname || '/';
};