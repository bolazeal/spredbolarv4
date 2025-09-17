import React from 'react';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../../store/auth';

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  requireAuth?: boolean;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ 
  children, 
  fallback = null, 
  requireAuth = true 
}) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);

  // If authentication is required and user is not authenticated
  if (requireAuth && !isAuthenticated) {
    return fallback as React.ReactElement;
  }

  // If authentication is not required or user is authenticated
  return children as React.ReactElement;
};

export default AuthGuard;