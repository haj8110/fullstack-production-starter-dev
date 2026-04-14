import { Link, useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Button } from './ui/Button';

export function Layout({ children }: { children: ReactNode }) {
  const nav = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div className="container">
      <div className="nav">
        <div className="brand">
          <Link to="/">Fullstack Production Starter</Link>
          <span className="badge">React + Express</span>
        </div>
        <div className="row" style={{ gap: 10 }}>
          {isAuthenticated ? (
            <>
              <span className="pill">
                {user?.email} • {user?.role}
              </span>
              <Button
                variant="secondary"
                onClick={async () => {
                  await logout();
                  nav('/login');
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="secondary" onClick={() => nav('/login')}>
                Login
              </Button>
              <Button onClick={() => nav('/register')}>Register</Button>
            </>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}

