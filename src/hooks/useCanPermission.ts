import { useAccess } from './useAccess';

export const useCanPermission = (permission: string) => {
  const { hasPermission } = useAccess();

  return hasPermission(permission);
};

