import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { AccessProvider } from '../context/AccessContext';
import { ProtectedRoute } from '../router/ProtectedRoute';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>(
    'react-router-dom'
  );

  return {
    ...actual,
    Navigate: ({ to }: { to: string }) => (
      <div data-testid="navigate">Redirect:{to}</div>
    )
  };
});

describe('ProtectedRoute', () => {
  it('renders children when access is allowed', () => {
    const html = renderToStaticMarkup(
      <AccessProvider permissions={['users.delete']}>
        <MemoryRouter>
          <ProtectedRoute permission="users.delete">
            <span>Delete page</span>
          </ProtectedRoute>
        </MemoryRouter>
      </AccessProvider>
    );

    expect(html).toContain('Delete page');
  });

  it('renders a redirect when access is denied and redirectTo is provided', () => {
    const html = renderToStaticMarkup(
      <AccessProvider permissions={['users.view']}>
        <MemoryRouter>
          <ProtectedRoute permission="users.delete" redirectTo="/">
            <span>Delete page</span>
          </ProtectedRoute>
        </MemoryRouter>
      </AccessProvider>
    );

    expect(html).toContain('Redirect:/');
    expect(html).not.toContain('Delete page');
  });

  it('renders the fallback when access is denied without redirectTo', () => {
    const html = renderToStaticMarkup(
      <AccessProvider roles={['editor']}>
        <MemoryRouter>
          <ProtectedRoute role="admin" fallback={<span>No route access</span>}>
            <span>Admin page</span>
          </ProtectedRoute>
        </MemoryRouter>
      </AccessProvider>
    );

    expect(html).toContain('No route access');
    expect(html).not.toContain('Admin page');
  });
});
