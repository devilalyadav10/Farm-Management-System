import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const Products = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState({}); // productId -> quantity to order
  const [message, setMessage] = useState({ text: '', type: '', id: null });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await API.get('/products');
      if (res.data.success) {
        setProducts(res.data.data);
        // Initialize default ordering quantity as 1
        const qtyMap = {};
        res.data.data.forEach(p => {
          qtyMap[p._id] = 1;
        });
        setQuantities(qtyMap);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    }
    setLoading(false);
  };

  const handleQuantityChange = (productId, val) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(1, Number(val))
    }));
  };

  const handleOrder = async (productId) => {
    setMessage({ text: '', type: '', id: null });
    const qty = quantities[productId] || 1;

    try {
      const res = await API.post('/orders', {
        products: [{ productId, quantity: qty }]
      });

      if (res.data.success) {
        setMessage({
          text: 'Order placed successfully!',
          type: 'success',
          id: productId
        });
        // Refresh products to show updated stock
        fetchProducts();
      }
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || 'Failed to place order',
        type: 'error',
        id: productId
      });
    }
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    setMessage({ text: '', type: '', id: null });

    try {
      const res = await API.delete(`/products/${productId}`);
      if (res.data.success) {
        setMessage({
          text: 'Product deleted successfully!',
          type: 'success',
          id: productId
        });
        fetchProducts();
      }
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || 'Failed to delete product',
        type: 'error',
        id: productId
      });
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading products...</div>;
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h2>Dairy Store Catalog</h2>
      {products.length === 0 ? (
        <p>No products available at the moment. Please check back later!</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {products.map((product) => (
            <div key={product._id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                {product.image && (
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px', marginBottom: '10px' }}
                  />
                )}
                <h3 style={{ margin: '5px 0' }}>{product.name}</h3>
                <span style={{ fontSize: '12px', padding: '2px 8px', backgroundColor: '#e2f0d9', borderRadius: '10px', color: '#385723', textTransform: 'capitalize' }}>
                  {product.type}
                </span>
                <p style={{ margin: '10px 0 5px 0' }}><strong>Price:</strong> Rs. {product.price}</p>
                <p style={{ margin: '5px 0' }}><strong>Size/Unit:</strong> {product.quantity}</p>
                <p style={{ margin: '5px 0' }}><strong>Stock:</strong> {product.stock > 0 ? product.stock : <span style={{ color: 'red' }}>Out of stock</span>}</p>
              </div>

              <div style={{ marginTop: '15px', paddingTop: '10px', borderTop: '1px solid #eee' }}>
                {message.id === product._id && (
                  <p style={{ color: message.type === 'success' ? 'green' : 'red', fontSize: '14px', margin: '0 0 10px 0' }}>
                    {message.text}
                  </p>
                )}

                {user?.role === 'farmer' ? (
                  <button
                    onClick={() => handleDelete(product._id)}
                    style={{
                      width: '100%',
                      padding: '8px',
                      backgroundColor: '#ff4d4d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete Product
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantities[product._id] || 1}
                      onChange={(e) => handleQuantityChange(product._id, e.target.value)}
                      disabled={product.stock === 0}
                      style={{ width: '50px', padding: '5px' }}
                    />
                    <button
                      onClick={() => handleOrder(product._id)}
                      disabled={product.stock === 0}
                      style={{
                        flex: 1,
                        padding: '8px',
                        backgroundColor: product.stock > 0 ? '#4CAF50' : '#ccc',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: product.stock > 0 ? 'pointer' : 'default'
                      }}
                    >
                      {product.stock > 0 ? 'Order Now' : 'Out of Stock'}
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
