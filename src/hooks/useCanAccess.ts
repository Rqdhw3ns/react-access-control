import type { AccessCheckOptions } from '../types';

import { useAccess } from './useAccess';

type HookAccessOptions = Omit<
  AccessCheckOptions,
  'userRoles' | 'userPermissions'
>;

export const useCanAccess = (options: HookAccessOptions) => {
  const { canAccess } = useAccess();

  return canAccess(options);
};

