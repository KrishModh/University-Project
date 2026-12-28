import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import CategorySidebar from '../../components/pos/CategorySidebar';
import ProductCard from '../../components/pos/ProductCard';
import TableSelector from '../../components/pos/TableSelector';
import CartSummary from '../../components/pos/CartSummary';
import PaymentPanel from '../../components/pos/PaymentPanel';
import ProfileManagementModal from '../../components/ProfileManagementModal';
import OrderHistoryModal from '../../components/pos/OrderHistoryModal';
import { useAuth } from '../../context/useAuth';
import POSLayout from '../../layouts/POSLayout';
import * as authService from '../../services/authService';
import { calculateCartTotals } from '../../utils/money';
import '../../css/pos/pos.css';

const MOCK_TABLES = [
  { id: 1, name: 'Table 01', seats: 4, status: 'available' },
  { id: 2, name: 'Table 02', seats: 2, status: 'occupied' },
  { id: 3, name: 'Table 03', seats: 4, status: 'available' },
  { id: 4, name: 'Table 04', seats: 6, status: 'reserved' },
  { id: 5, name: 'Patio 01', seats: 4, status: 'available' },
];

const MOCK_CATEGORIES = [
  { id: 1, slug: 'coffee', name: 'Coffee', icon: '☕' },
  { id: 2, slug: 'meals', name: 'Meals', icon: '🍝' },
  { id: 3, slug: 'snacks', name: 'Snacks', icon: '🍟' },
  { id: 4, slug: 'dessert', name: 'Dessert', icon: '🍰' },
  { id: 5, slug: 'cold-drinks', name: 'Cold Drinks', icon: '🧊' },
  { id: 6, slug: 'fast-food', name: 'Fast Food', icon: '🍔' },
];

const MOCK_PRODUCTS = [
  { id: 1, name: 'Cappuccino', category: 'coffee', category_name: 'Coffee', price: 180, quantity: 30, stock_status: 'in_stock', description: 'Velvety espresso with steamed milk and foam.', image_url: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80' },
  { id: 2, name: 'Espresso', category: 'coffee', category_name: 'Coffee', price: 120, quantity: 40, stock_status: 'in_stock', description: 'Short, rich, and aromatic cafe classic.', image_url: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=600&q=80' },
  { id: 3, name: 'Latte', category: 'coffee', category_name: 'Coffee', price: 140, quantity: 25, stock_status: 'in_stock', description: 'Rich espresso with steamed milk and a thin layer of foam.', image_url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80' },
  { id: 4, name: 'Mocha', category: 'coffee', category_name: 'Coffee', price: 160, quantity: 15, stock_status: 'in_stock', description: 'Espresso combined with chocolate syrup and steamed milk.', image_url: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80' },
  { id: 5, name: 'Americano', category: 'coffee', category_name: 'Coffee', price: 110, quantity: 40, stock_status: 'in_stock', description: 'Rich espresso shot diluted with hot water.', image_url: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=600&q=80' },
  { id: 6, name: 'Cold Coffee', category: 'coffee', category_name: 'Coffee', price: 150, quantity: 20, stock_status: 'in_stock', description: 'Chilled milk, espresso, and ice cream blended perfectly.', image_url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80' },
  { id: 7, name: 'Hazelnut Cappuccino', category: 'coffee', category_name: 'Coffee', price: 190, quantity: 12, stock_status: 'in_stock', description: 'Classic cappuccino infused with warm hazelnut syrup.', image_url: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80' },
  { id: 8, name: 'White Sauce Pasta', category: 'meals', category_name: 'Meals', price: 240, quantity: 15, stock_status: 'in_stock', description: 'Penne pasta tossed in rich, creamy bechamel sauce with vegetables.', image_url: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80' },
  { id: 9, name: 'Alfredo Pasta', category: 'meals', category_name: 'Meals', price: 260, quantity: 0, stock_status: 'out_of_stock', description: 'Creamy fettuccine Alfredo tossed with parmesan and fresh herbs.', image_url: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=600&q=80' },
  { id: 10, name: 'Paneer Wrap', category: 'meals', category_name: 'Meals', price: 180, quantity: 5, stock_status: 'low_stock', description: 'Grilled tortilla wrapped with spiced paneer, veggies, and mint mayo.', image_url: 'https://images.unsplash.com/photo-1626700051175-6518c4793fde?auto=format&fit=crop&w=600&q=80' },
  { id: 12, name: 'Nachos', category: 'snacks', category_name: 'Snacks', price: 160, quantity: 14, stock_status: 'in_stock', description: 'Crispy corn tortilla chips served with bubbling cheese sauce and salsa.', image_url: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=600&q=80' },
  { id: 13, name: 'French Fries', category: 'snacks', category_name: 'Snacks', price: 100, quantity: 35, stock_status: 'in_stock', description: 'Crispy golden classic potato fries sprinkled with sea salt.', image_url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80' },
  { id: 14, name: 'Club Sandwich', category: 'snacks', category_name: 'Snacks', price: 180, quantity: 12, stock_status: 'in_stock', description: 'Triple-decker sandwich with layered vegetables, cheese, and herb spread.', image_url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80' },
  { id: 15, name: 'Peri Peri Fries', category: 'snacks', category_name: 'Snacks', price: 130, quantity: 4, stock_status: 'low_stock', description: 'Crispy french fries tossed in spicy peri peri seasoning.', image_url: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80' },
  { id: 16, name: 'Choco Lava Cake', category: 'dessert', category_name: 'Dessert', price: 150, quantity: 18, stock_status: 'in_stock', description: 'Warm chocolate cake filled with rich oozing molten chocolate lava.', image_url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80' },
  { id: 17, name: 'Red Velvet Pastry', category: 'dessert', category_name: 'Dessert', price: 140, quantity: 10, stock_status: 'in_stock', description: 'Layers of moist red velvet cake filled with creamy cream cheese frosting.', image_url: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=600&q=80' },
  { id: 18, name: 'Brownie Sundae', category: 'dessert', category_name: 'Dessert', price: 180, quantity: 15, stock_status: 'in_stock', description: 'Hot chocolate brownie topped with vanilla ice cream and hot fudge.', image_url: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80' },
  { id: 19, name: 'Glazed Donut', category: 'dessert', category_name: 'Dessert', price: 90, quantity: 30, stock_status: 'in_stock', description: 'Classic soft yeast-raised donut coated in sweet sugar glaze.', image_url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80' },
  { id: 20, name: 'Virgin Mojito', category: 'cold-drinks', category_name: 'Cold Drinks', price: 130, quantity: 20, stock_status: 'in_stock', description: 'Refreshing blend of lime, fresh mint leaves, sugar, and carbonated soda.', image_url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80' },
  { id: 21, name: 'Oreo Shake', category: 'cold-drinks', category_name: 'Cold Drinks', price: 160, quantity: 22, stock_status: 'in_stock', description: 'Thick creamy milkshake blended with vanilla ice cream and Oreo cookies.', image_url: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80' },
  { id: 22, name: 'Chocolate Shake', category: 'cold-drinks', category_name: 'Cold Drinks', price: 150, quantity: 25, stock_status: 'in_stock', description: 'Decadent milkshake made with premium cocoa and chocolate ice cream.', image_url: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80' },
  { id: 23, name: 'Strawberry Smoothie', category: 'cold-drinks', category_name: 'Cold Drinks', price: 170, quantity: 15, stock_status: 'in_stock', description: 'Healthy blend of fresh strawberries, yogurt, and honey.', image_url: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80' },
  { id: 24, name: 'Cheese Burger', category: 'fast-food', category_name: 'Fast Food', price: 190, quantity: 20, stock_status: 'in_stock', description: 'Classic grilled patty topped with melted cheddar, lettuce, and tomatoes.', image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80' },
  { id: 25, name: 'Paneer Tikka Pizza', category: 'fast-food', category_name: 'Fast Food', price: 320, quantity: 15, stock_status: 'in_stock', description: 'Pizza crust loaded with spiced tandoori paneer cubes, capsicum, and onions.', image_url: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80' },
  { id: 26, name: 'Veg Spring Rolls', category: 'fast-food', category_name: 'Fast Food', price: 140, quantity: 18, stock_status: 'in_stock', description: 'Crispy golden rolls filled with sauteed mixed vegetables and glass noodles.', image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80' },
];

const MOCK_STATS = {
  total_orders: 86,
  total_revenue: 18420,
  pending_payments: 3,
  cancelled_orders: 2,
};

export default function POSPage() {
  const { user, logout, refreshUser } = useAuth();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTable, setSelectedTable] = useState(MOCK_TABLES[0]);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([
    { id: 1, name: 'Cappuccino', price: 180, quantity: 1 },
    { id: 11, name: 'Garlic Bread', price: 120, quantity: 1 },
  ]);
  const [notice, setNotice] = useState('Static UI preview — orders, coupons, and payments are not connected yet.');
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [couponCodeInput, setCouponCodeInput] = useState('');

  const totals = useMemo(() => calculateCartTotals(cart), [cart]);

  const filteredProducts = useMemo(() => {
    let result = MOCK_PRODUCTS;
    if (activeCategory !== 'all') {
      result = result.filter((product) => product.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((product) =>
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  const handlePreviewOnly = (action) => {
    setNotice(`${action} is not connected in this UI preview — this is a mock interface, not a working model yet.`);
  };

  const handleLogout = () => {
    logout();
    window.location.assign('/login');
  };

  return (
    <>
      <POSLayout
        selectedTable={selectedTable}
        user={user}
        onLogout={handleLogout}
        stats={MOCK_STATS}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenPassword={() => setIsProfileModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      >
        <main className="pos-main">
          <TableSelector
            tables={MOCK_TABLES}
            selectedTableId={selectedTable?.id}
            onSelect={(table) => {
              setSelectedTable(table);
              setNotice(`Previewing ${table?.name || 'Takeaway'} (static mock UI).`);
            }}
            tableSessions={{}}
          />

          {notice && (
            <div className="pos-alert">
              <span>{notice}</span>
              <button onClick={() => setNotice('')}>
                <RefreshCw size={15} />Clear
              </button>
            </div>
          )}

          <section className="pos-workspace">
            <CategorySidebar
              categories={MOCK_CATEGORIES}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
            />
            <section className="product-section">
              <div className="pos-section-heading">
                <div>
                  <span className="eyebrow">MENU (MOCK DATA)</span>
                  <h2>{activeCategory === 'all' ? 'All products' : MOCK_CATEGORIES.find((c) => c.slug === activeCategory)?.name}</h2>
                </div>
                <span>{filteredProducts.length} products</span>
              </div>
              {filteredProducts.length === 0 ? (
                <div className="cart-empty" style={{ margin: '16px 0', border: '1px dashed #dccfc2', padding: '60px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <strong>No products found</strong>
                  <span>Try searching for another item or category.</span>
                </div>
              ) : (
                <div className="product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAdd={() => handlePreviewOnly(`Adding "${product.name}" to a live order`)}
                      disabled={false}
                    />
                  ))}
                </div>
              )}
            </section>
            <aside className="pos-right-panel">
              <CartSummary
                items={cart}
                totals={totals}
                selectedTable={selectedTable}
                onIncrease={() => handlePreviewOnly('Updating cart quantities')}
                onDecrease={() => handlePreviewOnly('Updating cart quantities')}
                onRemove={() => handlePreviewOnly('Removing cart items')}
                onSend={() => handlePreviewOnly('Sending orders to the kitchen')}
                submitting={false}
                appliedCoupon={null}
                onOpenCouponModal={() => setIsCouponModalOpen(true)}
                onRemoveCoupon={() => handlePreviewOnly('Coupon removal')}
              />
              <div className="pos-right-panel__separator" />
              <PaymentPanel
                onPay={(method) => handlePreviewOnly(`${method === 'cash' ? 'Cash' : 'Razorpay'} payment checkout`)}
                disabled={false}
                customerName={customerName}
                setCustomerName={setCustomerName}
                customerEmail={customerEmail}
                setCustomerEmail={setCustomerEmail}
                customerPhone={customerPhone}
                setCustomerPhone={setCustomerPhone}
              />
            </aside>
          </section>
        </main>

        <OrderHistoryModal isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />

        {isCouponModalOpen && (
          <div className="payment-overlay">
            <div className="payment-modal">
              <h3>Apply Coupon Code (Preview)</h3>
              <p>Coupon validation is not connected to the backend in this milestone.</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setIsCouponModalOpen(false);
                  setCouponCodeInput('');
                  handlePreviewOnly('Applying coupons');
                }}
              >
                <div className="form-field" style={{ marginBottom: '20px' }}>
                  <div className="form-field__control" style={{ textTransform: 'uppercase' }}>
                    <input
                      autoFocus
                      placeholder="e.g. WELCOME10"
                      value={couponCodeInput}
                      onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase().replace(/\s+/g, ''))}
                      style={{ textAlign: 'center', letterSpacing: '0.05em', fontWeight: 'bold' }}
                    />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <button
                    type="button"
                    className="payment-modal__btn--failed"
                    onClick={() => { setIsCouponModalOpen(false); setCouponCodeInput(''); }}
                    style={{ background: '#eee7df', color: '#49352a' }}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="payment-modal__btn--success" style={{ background: '#547662' }}>
                    Preview Only
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </POSLayout>

      <ProfileManagementModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={user}
        apiService={authService}
        onProfileUpdate={(updated) => { if (refreshUser) refreshUser(updated); }}
      />
    </>
  );
}
