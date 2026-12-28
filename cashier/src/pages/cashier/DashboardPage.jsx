import { useState } from 'react';
import { ArrowRight, CircleDollarSign, Coffee, Plus, ReceiptText, UsersRound, UtensilsCrossed } from 'lucide-react';
import CashierLayout from '../../layouts/CashierLayout';
import MetricCard from '../../components/MetricCard';
import TableCard from '../../components/TableCard';
import OrderList from '../../components/OrderList';
import CategoryCard from '../../components/CategoryCard';
import '../../css/cashier/dashboard.css';

const mockDashboardData = {
  summary: [
    { label: 'Today’s sales', value: '₹18,420', detail: '+12.5% from yesterday (Demo)', icon: CircleDollarSign, tone: 'coffee' },
    { label: 'Total orders', value: '86', detail: '14 currently active (Demo)', icon: ReceiptText, tone: 'sage' },
    { label: 'Guests served', value: '134', detail: 'Average 1.6 per order', icon: UsersRound, tone: 'peach' },
    { label: 'Avg. order value', value: '₹214', detail: '+₹18 this week', icon: Coffee, tone: 'blue' },
  ],
  tables: [
    { name: 'Table 01', status: 'occupied', seats: 4, order: 'Order #1042', total: '₹860' },
    { name: 'Table 02', status: 'available', seats: 2 },
    { name: 'Table 03', status: 'reserved', seats: 4, order: 'Reserved · 1:30 PM' },
    { name: 'Table 04', status: 'occupied', seats: 6, order: 'Order #1046', total: '₹1,240' },
    { name: 'Table 05', status: 'available', seats: 2 },
    { name: 'Patio 01', status: 'occupied', seats: 4, order: 'Order #1048', total: '₹540' },
  ],
  orders: [
    { id: '#1048', customer: 'Patio 01', items: 3, time: '2 min ago', status: 'preparing', total: '₹540' },
    { id: '#1047', customer: 'Takeaway', items: 2, time: '6 min ago', status: 'ready', total: '₹380' },
    { id: '#1046', customer: 'Table 04', items: 7, time: '12 min ago', status: 'preparing', total: '₹1,240' },
    { id: '#1045', customer: 'Maya', items: 2, time: '18 min ago', status: 'served', total: '₹320' },
  ],
  categories: [
    { name: 'Coffee', count: 18, emoji: '☕', color: '#e6d3c1' },
    { name: 'Cold drinks', count: 12, emoji: '🥤', color: '#cfe3df' },
    { name: 'Breakfast', count: 9, emoji: '🥐', color: '#f3ddad' },
    { name: 'Desserts', count: 14, emoji: '🍰', color: '#ead0d0' },
  ],
};

export default function DashboardPage() {
  const [notice, setNotice] = useState('');
  const showMockNotice = (action) => {
    setNotice(`${action} is shown as a static UI preview in this milestone.`);
  };

  return (
    <CashierLayout>
      <div className="dashboard-heading">
        <div>
          <span className="eyebrow">STATIC UI PREVIEW · SAMPLE DATA</span>
          <h1>Good morning, let’s brew a great day.</h1>
          <p>Visual preview of the cashier dashboard with placeholder data (backend features are not wired up yet).</p>
        </div>
        <button className="primary-button primary-button--small" onClick={() => showMockNotice('Creating a new order')}>
          <Plus size={18} />New order
        </button>
      </div>
      {notice && (
        <div className="dashboard-notice">
          <span>{notice}</span>
          <button onClick={() => setNotice('')}>Dismiss</button>
        </div>
      )}
      <section className="metrics-grid">
        {mockDashboardData.summary.map((item) => (
          <MetricCard key={item.label} {...item} icon={item.icon || Coffee} />
        ))}
      </section>
      <section className="dashboard-grid">
        <div className="dashboard-column dashboard-column--wide">
          <div className="section-card">
            <div className="section-heading">
              <div><h2>Table overview</h2><p>Sample floor layout</p></div>
              <div className="table-legend">
                <span><i className="available" />Available</span>
                <span><i className="occupied" />Occupied</span>
                <span><i className="reserved" />Reserved</span>
              </div>
            </div>
            <div className="table-grid">
              {mockDashboardData.tables.map((table) => <TableCard key={table.name} table={table} />)}
            </div>
          </div>
          <div className="section-card">
            <div className="section-heading">
              <div><h2>Recent orders</h2><p>Placeholder activity from the floor</p></div>
              <button className="text-button" onClick={() => showMockNotice('Viewing all orders')}>View all <ArrowRight size={16} /></button>
            </div>
            <OrderList orders={mockDashboardData.orders} />
          </div>
        </div>
        <aside className="dashboard-column">
          <div className="section-card quick-actions">
            <div className="section-heading"><div><h2>Quick actions</h2><p>Design preview shortcuts</p></div></div>
            <button className="quick-action quick-action--primary" onClick={() => showMockNotice('Create new order')}>
              <span><Plus size={22} /></span><div><strong>Create new order</strong><small>Dine-in or takeaway</small></div><ArrowRight size={18} />
            </button>
            <button className="quick-action" onClick={() => showMockNotice('Manage tables')}>
              <span><UtensilsCrossed size={21} /></span><div><strong>Manage tables</strong><small>Update floor availability</small></div><ArrowRight size={18} />
            </button>
            <button className="quick-action" onClick={() => showMockNotice('Open orders')}>
              <span><ReceiptText size={21} /></span><div><strong>Open orders</strong><small>14 sample orders</small></div><ArrowRight size={18} />
            </button>
          </div>
          <div className="section-card">
            <div className="section-heading"><div><h2>Menu categories</h2><p>Sample collection preview</p></div></div>
            <div className="category-grid">
              {mockDashboardData.categories.map((category) => <CategoryCard key={category.name} category={category} />)}
            </div>
          </div>
        </aside>
      </section>
    </CashierLayout>
  );
}
