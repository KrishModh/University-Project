import React from 'react';

const overlayStyle = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0, 0, 0, 0.35)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9999,
  padding: '16px',
  fontFamily: 'Arial, Helvetica, sans-serif',
};

const modalStyle = {
  width: '100%',
  maxWidth: '420px',
  background: '#fff',
  border: '2px solid #666',
  padding: '20px',
  color: '#222',
};

const btnStyle = {
  padding: '8px 12px',
  border: '1px solid #666',
  background: '#eee',
  color: '#222',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: 'bold',
};

export default function ForgotPasswordModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div style={overlayStyle} role="dialog" aria-modal="true" aria-label="Reset Password">
      <div style={modalStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #bbb', paddingBottom: '10px', marginBottom: '14px' }}>
          <h3 style={{ margin: 0, fontSize: '18px' }}>Reset Password</h3>
          <button type="button" style={{ ...btnStyle, padding: '4px 8px' }} onClick={onClose}>Close</button>
        </div>

        <div style={{ border: '1px dashed #999', background: '#fafafa', padding: '12px', fontSize: '14px', lineHeight: '1.5', color: '#444' }}>
          Password reset via OTP is currently read-only and not active in this milestone.
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
          <button type="button" style={btnStyle} onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
