import type { ReactNode } from 'react';

export interface AccessRequirements {
  role?: string;
  roles?: string[];
  permission?: string;
  permissions?: string[];
  requireAll?: boolean;
}

export interface AccessCheckOptions extends AccessRequirements {
  userRoles?: string[];
  userPermissions?: string[];
}

export interface AccessContextValue {
  roles: string[];
  permissions: string[];
  hasRole: (roleOrRoles: string | string[], requireAll?: boolean) => boolean;
  hasPermission: (
    permissionOrPermissions: string | string[],
    requireAll?: boolean
  ) => boolean;
  canAccess: (
    options: Omit<AccessCheckOptions, 'userRoles' | 'userPermissions'>
  ) => boolean;
}

export interface AccessProviderProps {
  roles?: string[];
  permissions?: string[];
  children: ReactNode;
}

export interface CanProps extends AccessRequirements {
  children: ReactNode;
  fallback?: ReactNode;
}

export interface ProtectedRouteProps extends AccessRequirements {
  children: ReactNode;
  redirectTo?: string;
  fallback?: ReactNode;
}
