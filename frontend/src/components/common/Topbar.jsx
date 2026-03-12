import React from 'react';
import { useAuth } from '../../context/AuthContext';

export default function Topbar() {
  const { user, logout } = useAuth();

  return (
    <div className="topbar">
      <div>
        <div className="page-title" style={{ fontSize: 22, marginBottom: 0 }}>Welcome back</div>
        <div className="page-subtitle" style={{ marginBottom: 0 }}>
          Track your stocks, watchlists and portfolio in one place
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div className="user-pill">{user?.name || 'User'}</div>
        <button className="btn btn-outline" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}