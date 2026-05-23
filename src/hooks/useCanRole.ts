import { useAccess } from './useAccess';

export const useCanRole = (role: string) => {
  const { hasRole } = useAccess();

  return hasRole(role);
};

