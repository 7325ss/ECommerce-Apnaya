// src/pages/Cart.jsx
import { useEffect, useState } from 'react';
import { getCart, updateCartItem, removeCartItem, checkout } from '../services/api';
import { getRole } from '../utils/auth';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (getRole() !== 'ROLE_CUSTOMER') {
      navigate('/login');
      return;
    }
    setLoading(true);
    getCart()
      .then(setItems)
      .catch(err => setError(err.message || 'Failed to load cart'))
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleQty = async (productId, qty) => {
    try {
      const updated = await updateCartItem(productId, qty);
      setItems(updated);
    } catch (e) {
      alert(e.message || 'Update failed');
    }
  };

  const handleRemove = async (productId) => {
    try {
      const updated = await removeCartItem(productId);
      setItems(updated);
    } catch (e) {
      alert(e.message || 'Remove failed');
    }
  };

  const handleCheckout = async () => {
    setPlacing(true);
    try {
      await checkout();   // ⬅️ calls the API we added
      setItems([]);       // ⬅️ empty the cart UI immediately
      alert('Order placed');
      navigate('/orders');
    } catch (e) {
      alert(e.message || 'Checkout failed');
    } finally {
      setPlacing(false);
    }
  };

  const total = items.reduce((acc, it) => acc + (it.subTotal || 0), 0);

  return (
    <div className="container mt-4">
      <h4>Your Cart</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <div className="alert alert-info">Loading...</div>}

      {items.length === 0 && !loading ? (
        <div className="alert alert-secondary">Cart is empty.</div>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr>
            </thead>
            <tbody>
              {items.map(it => (
                <tr key={it.productId}>
                  <td>{it.productName}</td>
                  <td>₹{it.unitPrice?.toFixed(2)}</td>
                  <td style={{maxWidth:120}}>
                    <div className="input-group">
                      <input
                        type="number"
                        min="1"
                        className="form-control"
                        value={it.quantity}
                        onChange={e => handleQty(it.productId, parseInt(e.target.value || 1))}
                      />
                      <span className="input-group-text">pcs</span>
                    </div>
                  </td>
                  <td>₹{(it.subTotal || 0).toFixed(2)}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleRemove(it.productId)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="3" className="text-end fw-bold">Total</td>
                <td colSpan="2" className="fw-bold">₹{total.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>

          <div className="d-flex justify-content-end mt-3">
            <button className="btn btn-success" onClick={handleCheckout} disabled={placing}>
              {placing ? 'Placing...' : 'Checkout'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
