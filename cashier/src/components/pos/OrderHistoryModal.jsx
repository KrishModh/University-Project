import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, X, Search, DollarSign, ShoppingBag, Clock, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/money';

const MOCK_HISTORY = [
  {
    id: 1,
    order_number: 'ORD-1048',
    table: { name: 'Patio 01' },
    customer_name: 'Maya Patel',
    item_count: 3,
    total: 540,
    payment_method: 'upi',
    payment_status: 'paid',
    status: 'completed',
    kitchen_status: 'completed',
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    order_number: 'ORD-1047',
    table: null,
    customer_name: 'Walk-in Guest',
    item_count: 2,
    total: 380,
    payment_method: 'cash',
    payment_status: 'paid',
    status: 'completed',
    kitchen_status: 'preparing',
    created_at: new Date(Date.now() - 1800 * 1000).toISOString(),
  },
  {
    id: 3,
    order_number: 'ORD-1046',
    table: { name: 'Table 04' },
    customer_name: 'Rohan Mehta',
    item_count: 5,
    total: 1240,
    payment_method: 'card',
    payment_status: 'pending',
    status: 'active',
    kitchen_status: 'to_cook',
    created_at: new Date(Date.now() - 3600 * 1000).toISOString(),
  },
  {
    id: 4,
    order_number: 'ORD-1045',
    table: { name: 'Table 02' },
    customer_name: 'Ananya Rao',
    item_count: 2,
    total: 320,
    payment_method: 'cash',
    payment_status: 'paid',
    status: 'cancelled',
    kitchen_status: 'to_cook',
    created_at: new Date(Date.now() - 86400 * 1000).toISOString(),
  },
];

const MOCK_STATS = {
  total_orders: 86,
  total_revenue: 18420,
  pending_payments: 3,
};

export default function OrderHistoryModal({ isOpen, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [notice, setNotice] = useState('');
  const searchInputRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => searchInputRef.current?.focus(), 200);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredOrders = MOCK_HISTORY.filter((order) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      order.order_number.toLowerCase().includes(q) ||
      (order.table?.name || 'Takeaway').toLowerCase().includes(q) ||
      (order.customer_name || '').toLowerCase().includes(q);
    const matchesStatus =
      (statusFilter === 'all' && order.status !== 'cancelled') ||
      (statusFilter === 'paid' && order.payment_status === 'paid' && order.status !== 'cancelled') ||
      (statusFilter === 'pending' && order.payment_status === 'pending' && order.status !== 'cancelled') ||
      (statusFilter === 'cancelled' && order.status === 'cancelled');
    return matchesSearch && matchesStatus;
  });

  const formatDate = (isoString) =>
    new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date(isoString));

  return (
    <div
      ref={overlayRef}
      className="oh-overlay"
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
      aria-modal="true"
      role="dialog"
      aria-label="Order History Preview"
    >
      <div className="oh-modal">
        <div className="oh-nav">
          <div className="oh-nav__left">
            <button className="oh-nav__back" onClick={onClose} aria-label="Go back">
              <ArrowLeft size={18} />
            </button>
            <div className="oh-nav__title-group">
              <span className="oh-nav__eyebrow">STATIC PREVIEW · SAMPLE DATA</span>
              <h2 className="oh-nav__title">Order History & Analytics</h2>
            </div>
          </div>
          <div className="oh-nav__search">
            <Search size={16} className="oh-nav__search-icon" />
            <input
              ref={searchInputRef}
              type="text"
              className="oh-nav__search-input"
              placeholder="Search sample orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="oh-nav__search-clear" onClick={() => setSearchQuery('')}>
                <X size={14} />
              </button>
            )}
          </div>
          <button className="oh-nav__close" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="oh-body">
          {notice && (
            <div className="pos-alert" style={{ margin: '0 0 16px' }}>
              <span>{notice}</span>
              <button onClick={() => setNotice('')}>Dismiss</button>
            </div>
          )}

          <div className="history-stats-grid">
            <div className="stats-card stats-card--sage">
              <div className="stats-card__icon"><ShoppingBag size={18} /></div>
              <div className="stats-card__content"><small>Total Orders</small><strong>{MOCK_STATS.total_orders}</strong></div>
            </div>
            <div className="stats-card stats-card--blue">
              <div className="stats-card__icon"><DollarSign size={18} /></div>
              <div className="stats-card__content"><small>Total Sales</small><strong>{formatCurrency(MOCK_STATS.total_revenue)}</strong></div>
            </div>
            <div className="stats-card stats-card--orange">
              <div className="stats-card__icon"><Clock size={18} /></div>
              <div className="stats-card__content"><small>Pending Bills</small><strong>{MOCK_STATS.pending_payments}</strong></div>
            </div>
            <div className="stats-card stats-card--peach">
              <div className="stats-card__icon"><AlertCircle size={18} /></div>
              <div className="stats-card__content"><small>Cancelled Orders</small><strong>1</strong></div>
            </div>
          </div>

          <div className="oh-filter-bar">
            <div className="oh-results-count">{filteredOrders.length} sample transactions</div>
            <div className="history-filter-tabs">
              {['all', 'paid', 'pending', 'cancelled'].map((status) => (
                <button
                  key={status}
                  className={statusFilter === status ? 'is-active' : ''}
                  onClick={() => setStatusFilter(status)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="history-orders-list" style={{ border: 'none', background: 'transparent', padding: 0, gap: '12px', display: 'flex', flexDirection: 'column' }}>
            {filteredOrders.map((order) => {
              const isCancelled = order.status === 'cancelled';
              return (
                <div
                  key={order.id}
                  className={`history-order-row ${isCancelled ? 'history-order-row--cancelled' : ''}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '15px 18px',
                    background: isCancelled ? '#fffcfc' : '#fff',
                    border: '1px solid #eee7df',
                    borderRadius: '16px',
                    opacity: isCancelled ? 0.65 : 1,
                  }}
                >
                  <div className="history-order-row__main">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <strong>{order.order_number}</strong>
                      <span className="history-order-row__table">{order.table ? order.table.name : 'Takeaway'}</span>
                      <span className="oh-customer-tag">{order.customer_name}</span>
                    </div>
                    <small>{formatDate(order.created_at)} · {order.item_count} items</small>
                  </div>
                  <div className="history-order-row__details" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                    <div className="history-order-row__amount">{formatCurrency(order.total)}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span className="history-payment-method">{order.payment_method.toUpperCase()}</span>
                      <span className={`history-status-badge history-status-badge--${isCancelled ? 'cancelled' : order.payment_status}`}>
                        {(isCancelled ? 'cancelled' : order.payment_status).toUpperCase()}
                      </span>
                    </div>
                    {!isCancelled && (
                      <button
                        className="coupon-action-btn coupon-action-btn--delete"
                        onClick={() => setNotice('Order cancellation is not connected in this UI preview — this is a mock interface, not a working model yet.')}
                        style={{ padding: '4px 10px', fontSize: '0.74rem', border: '1px solid #f7e6e3', borderRadius: '8px', cursor: 'pointer' }}
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
