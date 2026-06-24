import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ productsCount: 0, lowStockCount: 0 });
  const [name, setName] = useState('');
  const [type, setType] = useState('milk');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user && user.role === 'farmer') {
      fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    try {
      const res = await API.get('/products');
      if (res.data.success) {
        const products = res.data.data;
        const lowStock = products.filter(p => p.stock <= 5).length;
        setStats({ productsCount: products.length, lowStockCount: lowStock });
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });
    setSubmitting(true);

    try {
      const res = await API.post('/products', {
        name, type,
        price: Number(price),
        quantity,
        stock: Number(stock),
        image
      });

      if (res.data.success) {
        setMessage({ text: 'Product added to catalog successfully.', type: 'success' });
        setName(''); setPrice(''); setQuantity(''); setStock(''); setImage('');
        fetchStats();
      }
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || 'Failed to add product. Please try again.',
        type: 'error'
      });
    }
    setSubmitting(false);
  };

  const typeEmoji = { milk: '🥛', curd: '🫙', ghee: '🧈' };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
<p className="page-subtitle">
  {user?.role === 'admin'
    ? 'Manage your dairy product inventory'
    : 'Welcome back — here’s what’s available for you'}
</p>
      </div>

      {/* Welcome Banner */}
      <div className="welcome-banner">
        <h2>Good day, {user?.name} 👋</h2>
        <p>
          You're signed in as a <strong>{user?.role}</strong>.
          {user?.role === 'farmer'
            ? ' Use this panel to manage your products and monitor inventory.'
            : ' Browse the catalog or check your order history below.'}
        </p>
      </div>

      {/* ── FARMER VIEW ── */}
      {user?.role === 'farmer' ? (
        <>
          {/* Stats Row */}
          <div className="grid-2 mb-24">
            <div className="stat-card">
              <div className="stat-number">{stats.productsCount}</div>
              <div className="stat-label">Total Products Listed</div>
            </div>
            <div className={`stat-card ${stats.lowStockCount > 0 ? 'danger' : ''}`}>
              <div className={`stat-number ${stats.lowStockCount > 0 ? 'red' : ''}`}>
                {stats.lowStockCount}
              </div>
              <div className="stat-label">
                {stats.lowStockCount > 0 ? '⚠ Low Stock Alert (≤ 5 units)' : 'Low Stock Items'}
              </div>
            </div>
          </div>

          {/* Add Product Form */}
          <div className="card">
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '18px', fontWeight: '700', marginBottom: '4px', color: 'var(--slate-900)' }}>
              Add New Product
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--slate-500)', marginBottom: '20px' }}>
              Fill in the details below to list a new dairy product in the store.
            </p>

            {message.text && (
              <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'} mb-16`}>
                {message.text}
              </div>
            )}

            <form onSubmit={handleAddProduct}>
              <div className="grid-2" style={{ marginBottom: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Product Name</label>
                  <input className="form-input" type="text" value={name}
                    onChange={(e) => setName(e.target.value)}
                    required placeholder="e.g. Fresh Cow Milk" />
                </div>
                <div className="form-group">
                  <label className="form-label">Product Type</label>
                  <select className="form-select" value={type}
                    onChange={(e) => setType(e.target.value)}>
                    <option value="milk">🥛 Milk</option>
                    <option value="curd">🫙 Curd</option>
                    <option value="ghee">🧈 Ghee</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Price (Rs.)</label>
                  <input className="form-input" type="number" value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required min="1" placeholder="120" />
                </div>
                <div className="form-group">
                  <label className="form-label">Quantity / Unit</label>
                  <input className="form-input" type="text" value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required placeholder="e.g. 1 Litre or 500g" />
                </div>
                <div className="form-group">
                  <label className="form-label">Stock Count</label>
                  <input className="form-input" type="number" value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required min="0" placeholder="50" />
                </div>
                <div className="form-group">
                  <label className="form-label">
                    Image URL <span style={{ color: 'var(--slate-500)', fontWeight: 400 }}>(optional)</span>
                  </label>
                  <input className="form-input" type="text" value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://example.com/image.jpg" />
                </div>
              </div>

              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Adding…' : '+ Add Product'}
              </button>
            </form>
          </div>
        </>
      ) : (
        /* ── CUSTOMER VIEW ── */
        <div className="grid-2">
          <Link to="/products" style={{ textDecoration: 'none' }}>
            <div className="card" style={{ cursor: 'pointer', transition: 'box-shadow 0.2s', borderLeft: '4px solid var(--green-700)' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>🛒</div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--slate-900)', marginBottom: '4px' }}>
                Browse Store
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--slate-500)' }}>
                Explore fresh dairy products and place an order.
              </p>
            </div>
          </Link>

          <Link to="/orders" style={{ textDecoration: 'none' }}>
            <div className="card" style={{ cursor: 'pointer', transition: 'box-shadow 0.2s', borderLeft: '4px solid var(--amber)' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>📋</div>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--slate-900)', marginBottom: '4px' }}>
                My Orders
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--slate-500)' }}>
                View your order history and track delivery status.
              </p>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;