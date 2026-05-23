import type { AccessCheckOptions } from '../types';

const normalizeValues = (value?: string | string[]): string[] => {
  if (typeof value === 'undefined') {
    return [];
  }

  return Array.isArray(value) ? value : [value];
};

const mergeRequirements = (
  singleValue?: string,
  multipleValues?: string[]
): string[] => {
  return [...normalizeValues(singleValue), ...normalizeValues(multipleValues)];
};

export const hasRole = (
  userRoles: string[] = [],
  requiredRoles: string | string[] = [],
  requireAll = false
): boolean => {
  const normalizedRequiredRoles = normalizeValues(requiredRoles);

  if (normalizedRequiredRoles.length === 0) {
    return true;
  }

  return requireAll
    ? normalizedRequiredRoles.every((role) => userRoles.includes(role))
    : normalizedRequiredRoles.some((role) => userRoles.includes(role));
};

export const hasPermission = (
  userPermissions: string[] = [],
  requiredPermissions: string | string[] = [],
  requireAll = false
): boolean => {
  const normalizedRequiredPermissions = normalizeValues(requiredPermissions);

  if (normalizedRequiredPermissions.length === 0) {
    return true;
  }

  return requireAll
    ? normalizedRequiredPermissions.every((permission) =>
        userPermissions.includes(permission)
      )
    : normalizedRequiredPermissions.some((permission) =>
        userPermissions.includes(permission)
      );
};

export const canAccess = ({
  userRoles = [],
  userPermissions = [],
  role,
  roles,
  permission,
  permissions,
  requireAll = false
}: AccessCheckOptions): boolean => {
  const requiredRoles = mergeRequirements(role, roles);
  const requiredPermissions = mergeRequirements(permission, permissions);

  if (requiredRoles.length === 0 && requiredPermissions.length === 0) {
    return true;
  }

  const roleAccess =
    requiredRoles.length === 0
      ? true
      : hasRole(userRoles, requiredRoles, requireAll);
  const permissionAccess =
    requiredPermissions.length === 0
      ? true
      : hasPermission(userPermissions, requiredPermissions, requireAll);

  if (requiredRoles.length > 0 && requiredPermissions.length > 0) {
    return requireAll
      ? roleAccess && permissionAccess
      : roleAccess || permissionAccess;
  }

  return roleAccess && permissionAccess;
};

