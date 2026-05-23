import { createContext } from 'react';
import type { Context } from 'react';

import type { AccessContextValue, AccessProviderProps } from '../types';
import {
  canAccess as canAccessUtil,
  hasPermission as hasPermissionUtil,
  hasRole as hasRoleUtil
} from '../utils/access';

type AccessContextStore = typeof globalThis & {
  __RQDHW3N_REACT_ACCESS_CONTROL_CONTEXT__?: Context<
    AccessContextValue | undefined
  >;
};

const accessContextStore = globalThis as AccessContextStore;

// Keep a single context instance across multiple bundle entrypoints.
export const AccessContext =
  accessContextStore.__RQDHW3N_REACT_ACCESS_CONTROL_CONTEXT__ ??
  (accessContextStore.__RQDHW3N_REACT_ACCESS_CONTROL_CONTEXT__ =
    createContext<AccessContextValue | undefined>(undefined));

export function AccessProvider({
  roles = [],
  permissions = [],
  children
}: AccessProviderProps) {
  const value: AccessContextValue = {
    roles,
    permissions,
    hasRole: (requiredRoles, requireAll = false) =>
      hasRoleUtil(roles, requiredRoles, requireAll),
    hasPermission: (requiredPermissions, requireAll = false) =>
      hasPermissionUtil(permissions, requiredPermissions, requireAll),
    canAccess: (options) =>
      canAccessUtil({
        ...options,
        userRoles: roles,
        userPermissions: permissions
      })
  };

  return (
    <AccessContext.Provider value={value}>{children}</AccessContext.Provider>
  );
}
