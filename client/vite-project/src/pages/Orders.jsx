import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const statusConfig = {
  pending: { label: 'Pending', className: 'badge-amber' },
  processing: { label: 'Processing', className: 'badge-blue' },
  completed: { label: 'Completed', className: 'badge-green' },
  cancelled: { label: 'Cancelled', className: 'badge-red' },
};

const Orders = () => {
  const { user } = useContext(AuthContext);
  const isFarmer = user?.role === 'farmer';

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      // farmer → GET /api/orders/all   (every customer's orders)
      // customer → GET /api/orders     (their own orders only)
      const endpoint = isFarmer ? '/orders/all' : '/orders';
      const res = await API.get(endpoint);
      if (res.data.success) setOrders(res.data.data);
    } catch (err) {
      console.error('Fetch orders error:', err);
      setError('Failed to load orders. Please refresh the page.');
    }
    setLoading(false);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const res = await API.put(`/orders/${orderId}/status`, { status: newStatus });
      if (res.data.success) {
        setOrders(prev =>
          prev.map(o => o._id === orderId ? { ...o, status: newStatus } : o)
        );
      }
    } catch (err) {
      console.error('Status update error:', err);
      alert('Could not update order status. Please try again.');
    }
    setUpdatingId(null);
  };

  if (loading) return <div className="loading-state">Loading orders…</div>;

  const getStatus = (s) => statusConfig[s] || { label: s, className: 'badge-blue' };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">
          {isFarmer ? 'All Customer Orders' : 'My Orders'}
        </h1>
        <p className="page-subtitle">
          {orders.length > 0
            ? `${orders.length} order${orders.length !== 1 ? 's' : ''} found`
            : 'No orders yet'}
        </p>
      </div>

      {error && (
        <div className="alert alert-error" style={{ marginBottom: '16px' }}>{error}</div>
      )}

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3>{isFarmer ? 'No customer orders yet' : 'No orders yet'}</h3>
          <p>{isFarmer ? 'Orders placed by customers will appear here.' : 'Head to the store to place your first order.'}</p>
        </div>
      ) : (
        <div>
          {orders.map((order) => {
            const s = getStatus(order.status);
            return (
              <div key={order._id} className="order-card">

                {/* Header */}
                <div className="order-header">
                  <div>
                    {/* Farmer sees customer name + email */}
                    {isFarmer && order.userId && (
                      <div style={{
                        fontSize: '13px',
                        fontWeight: '600',
                        color: 'var(--green-700)',
                        marginBottom: '6px'
                      }}>
                        👤 {order.userId.name}
                        <span style={{ fontWeight: '400', color: 'var(--slate-500)', marginLeft: '8px' }}>
                          {order.userId.email}
                        </span>
                      </div>
                    )}
                    <div className="section-label" style={{ marginBottom: '3px' }}>Order ID</div>
                    <div className="order-id">{order._id}</div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div className="order-date">
                      {new Date(order.createdAt).toLocaleDateString('en-NP', {
                        year: 'numeric', month: 'short', day: 'numeric'
                      })}
                    </div>
                    <span className={`badge ${s.className}`}>{s.label}</span>
                  </div>
                </div>

                {/* Items */}
                <div className="order-body">
                  <div className="section-label" style={{ marginBottom: '10px' }}>Items ordered</div>
                  <ul className="order-items">
                    {order.products.map((item, idx) => (
                      <li key={idx} className="order-item">
                        <span>
                          {item.name}
                          <span style={{ color: 'var(--slate-500)' }}> × {item.quantity}</span>
                        </span>
                        <span style={{ fontWeight: '600' }}>Rs. {item.price * item.quantity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer */}
                <div className="order-footer">
                  <span style={{ fontSize: '13px', color: 'var(--slate-500)' }}>
                    {order.products.reduce((acc, i) => acc + i.quantity, 0)} item(s)
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>

                    {/* Farmer: status change dropdown */}
                    {isFarmer && (
                      <select
                        value={order.status}
                        disabled={updatingId === order._id}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        style={{
                          fontSize: '13px',
                          padding: '5px 10px',
                          borderRadius: '6px',
                          border: '1px solid #ccc',
                          cursor: updatingId === order._id ? 'not-allowed' : 'pointer',
                          background: '#fff',
                          opacity: updatingId === order._id ? 0.5 : 1
                        }}
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    )}

                    <div className="order-total">Total: Rs. {order.totalPrice}</div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Orders;