import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';

export function LoginPage() {
  const nav = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <div className="grid">
      <div className="card">
        <h1 className="title">Welcome back</h1>
        <p className="subtitle">Login to your dashboard.</p>
        <div style={{ height: 14 }} />

        <form
          className="stack"
          onSubmit={async (e) => {
            e.preventDefault();
            setError(null);
            setIsSubmitting(true);
            try {
              await login({ email, password });
              nav('/dashboard');
            } catch (err: any) {
              setError(err?.response?.data?.error?.message ?? 'Login failed.');
            } finally {
              setIsSubmitting(false);
            }
          }}
        >
          <Input label="Email" value={email} onChange={setEmail} autoComplete="email" placeholder="you@company.com" />
          <Input
            label="Password"
            value={password}
            onChange={setPassword}
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
          />
          {error ? <div className="error">{error}</div> : null}
          <div className="row">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Logging in…' : 'Login'}
            </Button>
            <span className="hint">
              New here? <Link to="/register">Create an account</Link>
            </span>
          </div>
        </form>
      </div>

      <div className="card">
        <div className="stack">
          <div>
            <h3 style={{ margin: 0 }}>Production-ready auth</h3>
            <p className="hint" style={{ marginTop: 6 }}>
              Access token + rotating refresh token (httpOnly cookie). RBAC middleware included.
            </p>
          </div>
          <div className="pill">Tip: run with Docker for Postgres</div>
          <div className="hint">
            API URL: <code>{import.meta.env.VITE_API_URL ?? 'http://localhost:4000'}</code>
          </div>
        </div>
      </div>
    </div>
  );
}

