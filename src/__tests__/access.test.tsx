import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { Can } from '../components/Can';
import { AccessProvider } from '../context/AccessContext';
import { canAccess, hasPermission, hasRole } from '../utils/access';

describe('hasRole', () => {
  it('returns true when any required role matches by default', () => {
    expect(hasRole(['admin', 'editor'], ['viewer', 'admin'])).toBe(true);
  });

  it('returns false when all required roles are not present', () => {
    expect(hasRole(['admin'], ['admin', 'editor'], true)).toBe(false);
  });
});

describe('hasPermission', () => {
  it('returns true when a permission matches', () => {
    expect(
      hasPermission(['users.create', 'users.delete'], 'users.delete')
    ).toBe(true);
  });

  it('returns false when every required permission must match and one is missing', () => {
    expect(
      hasPermission(
        ['users.create'],
        ['users.create', 'users.update'],
        true
      )
    ).toBe(false);
  });
});

describe('canAccess', () => {
  it('allows access when a matching role is present', () => {
    expect(
      canAccess({
        userRoles: ['admin'],
        roles: ['admin', 'manager']
      })
    ).toBe(true);
  });

  it('allows access when a matching permission is present', () => {
    expect(
      canAccess({
        userPermissions: ['reports.view'],
        permission: 'reports.view'
      })
    ).toBe(true);
  });

  it('requires every supplied role and permission when requireAll is true', () => {
    expect(
      canAccess({
        userRoles: ['admin'],
        userPermissions: ['users.create'],
        roles: ['admin'],
        permissions: ['users.create', 'users.delete'],
        requireAll: true
      })
    ).toBe(false);
  });
});

describe('Can', () => {
  it('renders children when access is allowed', () => {
    const html = renderToStaticMarkup(
      <AccessProvider roles={['admin']}>
        <Can role="admin">
          <span>Allowed</span>
        </Can>
      </AccessProvider>
    );

    expect(html).toContain('Allowed');
  });

  it('renders the fallback when access is denied', () => {
    const html = renderToStaticMarkup(
      <AccessProvider permissions={['users.create']}>
        <Can
          permission="users.delete"
          fallback={<span>No access</span>}
        >
          <span>Allowed</span>
        </Can>
      </AccessProvider>
    );

    expect(html).toContain('No access');
    expect(html).not.toContain('Allowed');
  });
});

