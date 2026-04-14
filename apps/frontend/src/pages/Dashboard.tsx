import { useEffect, useState } from 'react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';
import { authApi } from '../services/authApi';

export function DashboardPage() {
  const { user, isLoading } = useAuth();
  const [adminMessage, setAdminMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setAdminMessage(null);
    setError(null);
  }, [user?.id]);

  return (
    <div className="grid" style={{ marginTop: 18 }}>
      <div className="card">
        <h1 className="title">Dashboard</h1>
        <p className="subtitle">You’re authenticated. Try the protected endpoints.</p>
        <div style={{ height: 14 }} />

        {isLoading ? (
          <div className="hint">Loading…</div>
        ) : (
          <div className="stack">
            <div className="pill">
              Signed in as <strong>{user?.email}</strong> ({user?.role})
            </div>
            <div className="row" style={{ justifyContent: 'flex-start' }}>
              <Button
                variant="secondary"
                onClick={async () => {
                  setError(null);
                  try {
                    const res = await authApi.me();
                    setAdminMessage(`GET /users/me OK: ${res.user.email} (${res.user.role})`);
                  } catch (err: any) {
                    setError(err?.response?.data?.error?.message ?? 'Request failed.');
                  }
                }}
              >
                Call /users/me
              </Button>
              <Button
                onClick={async () => {
                  setError(null);
                  try {
                    const res = await authApi.admin();
                    setAdminMessage(res.message);
                  } catch (err: any) {
                    setError(err?.response?.data?.error?.message ?? 'Admin request failed.');
                  }
                }}
              >
                Call /users/admin
              </Button>
            </div>
            {adminMessage ? <div className="card" style={{ padding: 12 }}>{adminMessage}</div> : null}
            {error ? <div className="error">{error}</div> : null}
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Next steps</h3>
        <div className="stack">
          <div className="hint">- Add pagination, filters, and list views</div>
          <div className="hint">- Add email verification + password resets</div>
          <div className="hint">- Add audit logging and rate limiting</div>
          <div className="hint">- Add tests + CI</div>
        </div>
      </div>
    </div>
  );
}

