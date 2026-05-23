import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { AccessProvider, Can, useCanAccess } from '@rqdhw3n/react-access-control';
import { ProtectedRoute } from '@rqdhw3n/react-access-control/router';

function UserActions() {
  const canManageUsers = useCanAccess({
    permissions: ['users.create', 'users.delete'],
    requireAll: false
  });

  return canManageUsers ? <p>User actions are available.</p> : null;
}

export default function App() {
  return (
    <AccessProvider
      roles={['admin']}
      permissions={['dashboard.view', 'users.create', 'users.delete']}
    >
      <BrowserRouter>
        <main style={{ fontFamily: 'sans-serif', margin: '2rem auto', maxWidth: 640 }}>
          <h1>react-access-control</h1>
          <Can role="admin">
            <p>Admin panel visible.</p>
          </Can>
          <Can permission="billing.manage" fallback={<p>Billing access denied.</p>}>
            <p>Billing tools visible.</p>
          </Can>
          <UserActions />
          <Routes>
            <Route path="/" element={<p>Home page</p>} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute permission="dashboard.view" redirectTo="/">
                  <p>Dashboard page</p>
                </ProtectedRoute>
              }
            />
            <Route
              path="/users/delete"
              element={
                <ProtectedRoute permission="users.delete" fallback={<p>Delete access denied.</p>}>
                  <p>Delete users page</p>
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </BrowserRouter>
    </AccessProvider>
  );
}
