import React from 'react';
import { useAuth } from '../../context/AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <h1 className="page-title">Profile</h1>
      <div className="page-subtitle">Your account details</div>

      <div className="card" style={{ maxWidth: 560 }}>
        <div className="form-group">
          <label className="label">Name</label>
          <input className="input" value={user?.name || ''} readOnly />
        </div>

        <div className="form-group">
          <label className="label">Email</label>
          <input className="input" value={user?.email || ''} readOnly />
        </div>
      </div>
    </div>
  );
}