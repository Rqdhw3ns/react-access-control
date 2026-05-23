import { Navigate } from 'react-router-dom';

import type { ProtectedRouteProps } from '../types';
import { useCanAccess } from '../hooks/useCanAccess';

export function ProtectedRoute({
  role,
  roles,
  permission,
  permissions,
  requireAll,
  redirectTo,
  fallback = null,
  children
}: ProtectedRouteProps) {
  const isAllowed = useCanAccess({
    role,
    roles,
    permission,
    permissions,
    requireAll
  });

  if (isAllowed) {
    return <>{children}</>;
  }

  if (redirectTo) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{fallback}</>;
}
