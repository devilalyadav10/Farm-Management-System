import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const Products = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState({});
  const [message, setMessage] = useState({ text: '', type: '', id: null });

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await API.get('/products');
      if (res.data.success) {
        setProducts(res.data.data);
        const qtyMap = {};
        res.data.data.forEach(p => { qtyMap[p._id] = 1; });
        setQuantities(qtyMap);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    }
    setLoading(false);
  };

  const handleQuantityChange = (productId, val) => {
    setQuantities(prev => ({ ...prev, [productId]: Math.max(1, Number(val)) }));
  };

  const handleOrder = async (productId) => {
    setMessage({ text: '', type: '', id: null });
    const qty = quantities[productId] || 1;
    try {
      const res = await API.post('/orders', {
        products: [{ productId, quantity: qty }]
      });
      if (res.data.success) {
        setMessage({ text: 'Order placed successfully!', type: 'success', id: productId });
        fetchProducts();
      }
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || 'Failed to place order.',
        type: 'error', id: productId
      });
    }
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return;
    setMessage({ text: '', type: '', id: null });
    try {
      const res = await API.delete(`/products/${productId}`);
      if (res.data.success) {
        setMessage({ text: 'Product removed from catalog.', type: 'success', id: productId });
        fetchProducts();
      }
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || 'Failed to delete product.',
        type: 'error', id: productId
      });
    }
  };

  const typeLabel = { milk: '🥛 Milk', curd: '🫙 Curd', ghee: '🧈 Ghee' };

  if (loading) {
    return (
      <div className="loading-state">
        <span>Loading products…</span>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">
          {user?.role === 'farmer' ? 'Product Catalog' : 'Dairy Store'}
        </h1>
        <p className="page-subtitle">
          {user?.role === 'farmer'
            ? `${products.length} product${products.length !== 1 ? 's' : ''} listed — manage your inventory`
            : 'Fresh dairy products, sourced directly from farms'}
        </p>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🫙</div>
          <h3>No products available</h3>
          <p>Check back later or ask a farmer to add products.</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              {product.image
                ? <img className="product-img" src={product.image} alt={product.name} />
                : <div className="product-img-placeholder">
                    {typeLabel[product.type]?.charAt(0) || '🥛'}
                  </div>
              }

              <div className="product-body">
                <div className="flex-between mb-4">
                  <span className="badge badge-green">
                    {typeLabel[product.type] || product.type}
                  </span>
                  {product.stock <= 5 && product.stock > 0 && (
                    <span className="badge badge-amber">Low stock</span>
                  )}
                  {product.stock === 0 && (
                    <span className="badge badge-red">Out of stock</span>
                  )}
                </div>

                <div className="product-name mt-8">{product.name}</div>
                <div className="product-meta">{product.quantity}</div>
                <div className="product-price mt-8">Rs. {product.price}</div>

                {product.stock > 0 && (
                  <div className="product-meta mt-4" style={{ fontSize: '12px' }}>
                    {product.stock} units available
                  </div>
                )}

                {/* Per-card message */}
                {message.id === product._id && (
                  <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'} mt-8`}
                    style={{ fontSize: '12.5px', padding: '7px 10px' }}>
                    {message.text}
                  </div>
                )}
              </div>

              <div className="product-footer">
                {user?.role === 'farmer' ? (
                  <button
                    className="btn btn-danger btn-full btn-sm"
                    onClick={() => handleDelete(product._id)}
                  >
                    Remove Product
                  </button>
                ) : (
                  <div className="qty-row">
                    <input
                      className="qty-input"
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantities[product._id] || 1}
                      onChange={(e) => handleQuantityChange(product._id, e.target.value)}
                      disabled={product.stock === 0}
                    />
                    <button
                      className={`btn btn-full btn-sm ${product.stock > 0 ? 'btn-amber' : 'btn-ghost'}`}
                      onClick={() => handleOrder(product._id)}
                      disabled={product.stock === 0}
                    >
                      {product.stock > 0 ? 'Order Now' : 'Unavailable'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;