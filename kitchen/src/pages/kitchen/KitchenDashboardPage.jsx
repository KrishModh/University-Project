import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import ProfileManagementModal from '../../components/ProfileManagementModal';
import * as authService from '../../services/authService';

const TABS = [
  { id: 'display', label: 'Kitchen Display' },
  { id: 'completed', label: 'Completed' },
  { id: 'menu', label: 'Menu' },
  { id: 'settings', label: 'Settings' },
];

const boxStyle = {
  border: '2px dashed #999',
  padding: '14px',
  background: '#fafafa',
};

const btnStyle = {
  padding: '6px 10px',
  border: '1px solid #666',
  background: '#eee',
  cursor: 'pointer',
  fontSize: '13px',
};

export default function KitchenDashboardPage() {
  const { user, logout, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('display');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', background: '#f2f2f2', color: '#222' }}>
      <aside style={{ width: '210px', borderRight: '2px dashed #888', padding: '16px', background: '#e9e9e9' }}>
        <div style={{ border: '1px solid #666', padding: '8px', marginBottom: '16px', fontWeight: 'bold' }}>
          BrewSync Kitchen
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                ...btnStyle,
                textAlign: 'left',
                background: activeTab === tab.id ? '#cfcfcf' : '#fff',
                fontWeight: activeTab === tab.id ? 'bold' : 'normal',
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <header style={{ borderBottom: '2px dashed #888', padding: '12px 20px', background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '14px' }}>
            <strong>Kitchen Staff Portal</strong>
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: '#555' }}>{user?.name || 'Kitchen Staff'}</span>
            <button style={btnStyle} onClick={() => setIsProfileModalOpen(true)}>Profile</button>
            <button style={btnStyle} onClick={() => { logout(); navigate('/login', { replace: true }); }}>Logout</button>
          </div>
        </header>

        <main style={{ padding: '20px' }}>
          {activeTab === 'display' && (
            <section>
              <h2 style={{ marginTop: 0 }}>Kitchen Display</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
                {['To Cook', 'Preparing', 'Completed'].map((col) => (
                  <div key={col} style={boxStyle}>
                    <h3 style={{ marginTop: 0, borderBottom: '1px solid #999', paddingBottom: '6px' }}>{col}</h3>
                    <div style={{ border: '1px dashed #777', background: '#fff', padding: '12px', fontSize: '13px', color: '#555' }}>
                      {col === 'To Cook' && 'Incoming orders will appear here.'}
                      {col === 'Preparing' && 'Orders being prepared will appear here.'}
                      {col === 'Completed' && 'Completed orders will appear here.'}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'completed' && (
            <section>
              <h2 style={{ marginTop: 0 }}>Completed</h2>
              <div style={boxStyle}>
                <p style={{ margin: 0 }}>Completed orders will appear here.</p>
              </div>
            </section>
          )}

          {activeTab === 'menu' && (
            <section>
              <h2 style={{ marginTop: 0 }}>Menu</h2>
              <div style={boxStyle}>
                <p style={{ margin: 0 }}>Kitchen menu items will appear here.</p>
              </div>
            </section>
          )}

          {activeTab === 'settings' && (
            <section>
              <h2 style={{ marginTop: 0 }}>Settings</h2>
              <div style={boxStyle}>
                <p style={{ margin: 0 }}>Display and notification preferences will appear here.</p>
              </div>
            </section>
          )}
        </main>
      </div>

      <ProfileManagementModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={user}
        apiService={authService}
        onProfileUpdate={(updated) => { if (refreshUser) refreshUser(updated); }}
      />
    </div>
  );
}
