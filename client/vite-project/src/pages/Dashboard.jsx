import { useContext, useEffect, useState } from 'react';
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
        setStats({
          productsCount: products.length,
          lowStockCount: lowStock
        });
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    try {
      const res = await API.post('/products', {
        name,
        type,
        price: Number(price),
        quantity,
        stock: Number(stock),
        image
      });

      if (res.data.success) {
        setMessage({ text: 'Product added successfully!', type: 'success' });
        // Reset form
        setName('');
        setPrice('');
        setQuantity('');
        setStock('');
        setImage('');
        fetchStats();
      }
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || 'Failed to add product',
        type: 'error'
      });
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Dashboard</h1>
      <div style={{ padding: '15px', backgroundColor: '#e2f0d9', borderRadius: '4px', marginBottom: '20px' }}>
        <h3>Welcome, {user?.name}!</h3>
        <p>You are logged in as a <strong>{user?.role}</strong>.</p>
      </div>

      {user?.role === 'farmer' ? (
        <div>
          <h2>Farmer Management Panel</h2>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
            <div style={{ flex: 1, padding: '20px', border: '1px solid #ccc', borderRadius: '8px', textAlign: 'center' }}>
              <h4>Total Products</h4>
              <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '10px 0' }}>{stats.productsCount}</p>
            </div>
            <div style={{ flex: 1, padding: '20px', border: '1px solid #ccc', borderRadius: '8px', textAlign: 'center', backgroundColor: stats.lowStockCount > 0 ? '#fce4d6' : 'white' }}>
              <h4>Low Stock Alert (≤ 5)</h4>
              <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '10px 0', color: stats.lowStockCount > 0 ? 'red' : 'black' }}>{stats.lowStockCount}</p>
            </div>
          </div>

          <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h3>Add New Dairy Product</h3>
            {message.text && (
              <p style={{ color: message.type === 'success' ? 'green' : 'red', fontWeight: 'bold' }}>
                {message.text}
              </p>
            )}
            <form onSubmit={handleAddProduct}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px' }}>Product Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="e.g. Fresh Cow Milk"
                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px' }}>Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                  >
                    <option value="milk">Milk</option>
                    <option value="curd">Curd</option>
                    <option value="ghee">Ghee</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px' }}>Price (Rs.)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    min="1"
                    placeholder="e.g. 120"
                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px' }}>Quantity / Unit</label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                    placeholder="e.g. 1 Litre or 500g"
                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px' }}>Stock Count</label>
                  <input
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                    min="0"
                    placeholder="e.g. 50"
                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px' }}>Image URL (Optional)</label>
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="e.g. https://example.com/image.jpg"
                    style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>
              <button
                type="submit"
                style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
              >
                Add Product
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div>
          <h2>Customer Dashboard</h2>
          <p>Browse dairy products in the store and track your orders seamlessly.</p>
          <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
            <div style={{ flex: 1, padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
              <h4>Quick Links</h4>
              <ul>
                <li>Browse and purchase items: <a href="/products">Store Catalog</a></li>
                <li>Review status of your orders: <a href="/orders">My Orders</a></li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
