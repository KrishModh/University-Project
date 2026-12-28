import React, { useState } from 'react';

const overlayStyle = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0, 0, 0, 0.35)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9999,
  padding: '16px',
  fontFamily: 'sans-serif',
};

const modalStyle = {
  width: '100%',
  maxWidth: '460px',
  background: '#fff',
  border: '2px dashed #888',
  padding: '20px',
  color: '#222',
};

const btnStyle = {
  padding: '6px 12px',
  border: '1px solid #666',
  background: '#eee',
  color: '#222',
  cursor: 'pointer',
  fontSize: '13px',
};

const fieldBoxStyle = {
  width: '100%',
  padding: '8px',
  border: '1px solid #bbb',
  background: '#f5f5f5',
  fontSize: '14px',
  boxSizing: 'border-box',
  color: '#333',
};

const labelStyle = {
  display: 'block',
  fontSize: '13px',
  fontWeight: 'bold',
  marginBottom: '4px',
};

export default function ProfileManagementModal({ isOpen, onClose, user, roleLabel = 'Cashier' }) {
  const [activeTab, setActiveTab] = useState('profile');

  if (!isOpen) return null;

  const joinedDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'N/A';

  return (
    <div style={overlayStyle} role="dialog" aria-modal="true" aria-label="My Account">
      <div style={modalStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #999', paddingBottom: '10px', marginBottom: '12px' }}>
          <h3 style={{ margin: 0, fontSize: '18px' }}>My Account</h3>
          <button type="button" style={btnStyle} onClick={onClose}>Close</button>
        </div>

        <div style={{ background: '#f5f5f5', border: '1px dashed #999', padding: '8px 10px', marginBottom: '12px', fontSize: '13px', lineHeight: '1.5' }}>
          <div><strong>Portal:</strong> BrewSync {roleLabel}</div>
          <div><strong>Role:</strong> {user?.role || roleLabel}</div>
          <div><strong>Joined:</strong> {joinedDate}</div>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
          <button
            type="button"
            style={{ ...btnStyle, background: activeTab === 'profile' ? '#cfcfcf' : '#fff', fontWeight: activeTab === 'profile' ? 'bold' : 'normal' }}
            onClick={() => setActiveTab('profile')}
          >
            Profile Details
          </button>
          <button
            type="button"
            style={{ ...btnStyle, background: activeTab === 'password' ? '#cfcfcf' : '#fff', fontWeight: activeTab === 'password' ? 'bold' : 'normal' }}
            onClick={() => setActiveTab('password')}
          >
            Change Password
          </button>
        </div>

        {activeTab === 'profile' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div>
              <span style={labelStyle}>Full Name</span>
              <div style={fieldBoxStyle}>{user?.name || '—'}</div>
            </div>
            <div>
              <span style={labelStyle}>Email Address</span>
              <div style={fieldBoxStyle}>{user?.email || '—'}</div>
            </div>
            <div>
              <span style={labelStyle}>Phone Number</span>
              <div style={fieldBoxStyle}>{user?.phone || 'Not provided'}</div>
            </div>
            <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
              Profile editing is read-only at this stage.
            </div>
          </div>
        ) : (
          <div style={{ border: '1px dashed #999', background: '#fafafa', padding: '12px', fontSize: '13px', color: '#444' }}>
            Password changes are read-only at this stage.
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
          <button type="button" style={btnStyle} onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
