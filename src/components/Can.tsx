import type { CanProps } from '../types';

import { useCanAccess } from '../hooks/useCanAccess';

export function Can({
  role,
  roles,
  permission,
  permissions,
  requireAll,
  fallback = null,
  children
}: CanProps) {
  const isAllowed = useCanAccess({
    role,
    roles,
    permission,
    permissions,
    requireAll
  });

  return isAllowed ? <>{children}</> : <>{fallback}</>;
}

