import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';

export function RegisterPage() {
  const nav = useNavigate();
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <div className="grid">
      <div className="card">
        <h1 className="title">Create your account</h1>
        <p className="subtitle">Get a working fullstack app in minutes.</p>
        <div style={{ height: 14 }} />

        <form
          className="stack"
          onSubmit={async (e) => {
            e.preventDefault();
            setError(null);
            setIsSubmitting(true);
            try {
              await register({ email, password });
              nav('/login');
            } catch (err: any) {
              setError(err?.response?.data?.error?.message ?? 'Registration failed.');
            } finally {
              setIsSubmitting(false);
            }
          }}
        >
          <Input label="Email" value={email} onChange={setEmail} autoComplete="email" placeholder="you@company.com" />
          <Input
            label="Password (min 8 chars)"
            value={password}
            onChange={setPassword}
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
          />
          {error ? <div className="error">{error}</div> : null}
          <div className="row">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating…' : 'Create account'}
            </Button>
            <span className="hint">
              Already have one? <Link to="/login">Login</Link>
            </span>
          </div>
          <div className="hint">
            This starter ships with a secure default: refresh token stored as httpOnly cookie; access token returned in
            response.
          </div>
        </form>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>What you get</h3>
        <div className="stack">
          <div className="pill">Clean structure (routes → controllers → services → models)</div>
          <div className="pill">Zod validation + global error handler</div>
          <div className="pill">RBAC-ready (admin-only endpoint included)</div>
        </div>
      </div>
    </div>
  );
}

