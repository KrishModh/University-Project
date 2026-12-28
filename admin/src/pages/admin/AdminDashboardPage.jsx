import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import ProfileManagementModal from '../../components/ProfileManagementModal';
import * as authService from '../../services/authService';
import ReportsPage from './ReportsPage';

const TABS = [
  { id: 'inventory', label: 'Dashboard / Inventory' },
  { id: 'coupons', label: 'Coupons' },
  { id: 'approvals', label: 'Staff Directory' },
  { id: 'customers', label: 'Customers' },
  { id: 'reports', label: 'Reports' },
  { id: 'tables', label: 'Table Management' },
  { id: 'settings', label: 'Settings' },
];

const boxStyle = {
  border: '2px dashed #999',
  padding: '16px',
  background: '#fafafa',
  marginBottom: '12px',
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  background: '#fff',
};

const cellStyle = {
  border: '1px solid #bbb',
  padding: '8px',
  textAlign: 'left',
  fontSize: '14px',
};

const btnStyle = {
  padding: '6px 10px',
  border: '1px solid #666',
  background: '#eee',
  cursor: 'pointer',
  fontSize: '13px',
};

export default function AdminDashboardPage() {
  const { user, logout, refreshUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(location.pathname === '/admin/reports' ? 'reports' : 'inventory');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const goToTab = (tab) => {
    setActiveTab(tab);
    navigate(tab === 'reports' ? '/admin/reports' : '/admin');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif', background: '#f2f2f2', color: '#222' }}>
      <aside style={{ width: '220px', borderRight: '2px dashed #888', padding: '16px', background: '#e9e9e9' }}>
        <div style={{ border: '1px solid #666', padding: '8px', marginBottom: '16px', fontWeight: 'bold' }}>
          BrewSync Admin
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => goToTab(tab.id)}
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
            <strong>Admin Portal</strong>
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', color: '#555' }}>{user?.name || 'Admin'} ({user?.email})</span>
            <button style={btnStyle} onClick={() => setIsProfileModalOpen(true)}>Profile</button>
            <button style={btnStyle} onClick={() => { logout(); navigate('/login', { replace: true }); }}>Logout</button>
          </div>
        </header>

        <main style={{ padding: '20px' }}>
          {activeTab === 'inventory' && (
            <section>
              <h2 style={{ marginTop: 0 }}>Dashboard / Inventory</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '16px' }}>
                <div style={boxStyle}>Revenue<br /><strong>--</strong></div>
                <div style={boxStyle}>Orders<br /><strong>--</strong></div>
                <div style={boxStyle}>Menu Items<br /><strong>--</strong></div>
                <div style={boxStyle}>Tables<br /><strong>--</strong></div>
              </div>
              <div style={boxStyle}>
                <p style={{ marginTop: 0 }}><strong>Menu Inventory</strong></p>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={cellStyle}>Item</th>
                      <th style={cellStyle}>Category</th>
                      <th style={cellStyle}>Price</th>
                      <th style={cellStyle}>Stock</th>
                      <th style={cellStyle}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={cellStyle} colSpan={5}>Menu items and stock levels will appear here.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === 'coupons' && (
            <section>
              <h2 style={{ marginTop: 0 }}>Coupons</h2>
              <div style={boxStyle}>
                <p style={{ marginTop: 0 }}>Discount codes and offers will appear here.</p>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={cellStyle}>Code</th>
                      <th style={cellStyle}>Discount</th>
                      <th style={cellStyle}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={cellStyle} colSpan={3}>No coupons added yet.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === 'approvals' && (
            <section>
              <h2 style={{ marginTop: 0 }}>Staff Directory</h2>
              <div style={boxStyle}>
                <p style={{ marginTop: 0 }}>Cashier and kitchen staff accounts will appear here.</p>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={cellStyle}>Name</th>
                      <th style={cellStyle}>Email</th>
                      <th style={cellStyle}>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={cellStyle} colSpan={3}>Registered staff members will be listed here.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {activeTab === 'customers' && (
            <section>
              <h2 style={{ marginTop: 0 }}>Customers</h2>
              <div style={boxStyle}>
                <p style={{ margin: 0 }}>Customer profiles and order history will appear here.</p>
              </div>
            </section>
          )}

          {activeTab === 'reports' && <ReportsPage />}

          {activeTab === 'tables' && (
            <section>
              <h2 style={{ marginTop: 0 }}>Table Management</h2>
              <div style={boxStyle}>
                <p style={{ marginTop: 0 }}>Cafe tables and seating setup will appear here.</p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {['T1', 'T2', 'T3', 'T4'].map((t) => (
                    <div key={t} style={{ border: '2px dashed #777', padding: '18px 24px', background: '#fff' }}>
                      Table {t}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {activeTab === 'settings' && (
            <section>
              <h2 style={{ marginTop: 0 }}>Settings</h2>
              <div style={boxStyle}>
                <p style={{ margin: 0 }}>Cafe settings and preferences will appear here.</p>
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
