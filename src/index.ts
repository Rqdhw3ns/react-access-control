export { Can } from './components/Can';
export { AccessContext, AccessProvider } from './context/AccessContext';
export { useAccess } from './hooks/useAccess';
export { useCanAccess } from './hooks/useCanAccess';
export { useCanPermission } from './hooks/useCanPermission';
export { useCanRole } from './hooks/useCanRole';
export { canAccess, hasPermission, hasRole } from './utils/access';

export type {
  AccessCheckOptions,
  AccessContextValue,
  AccessProviderProps,
  AccessRequirements,
  CanProps,
  ProtectedRouteProps
} from './types';
