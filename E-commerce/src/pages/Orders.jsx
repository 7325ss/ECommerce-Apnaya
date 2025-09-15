// src/pages/Orders.jsx
import { useEffect, useState } from 'react';
import { cancelOrder, getMyOrders, getOrderItems } from '../services/api';
import { getRole } from '../utils/auth';
import { useNavigate } from 'react-router-dom';

export default function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [itemsMap, setItemsMap] = useState({});
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(5);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (getRole() !== 'ROLE_CUSTOMER') {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    setLoading(true);
    setError('');
    getMyOrders(page, size)
      .then(async data => {
        setOrders(data.content || []);
        setTotalPages(data.totalPages || 0);
        const map = {};
        for (const o of data.content || []) {
          try { map[o.orderId] = await getOrderItems(o.orderId); }
          catch { map[o.orderId] = []; }
        }
        setItemsMap(map);
      })
      .catch(err => setError(err.message || 'Failed to load orders'))
      .finally(() => setLoading(false));
  }, [page, size]);

  const onCancel = async (orderId) => {
    if (!confirm('Cancel this order?')) return;
    try {
      await cancelOrder(orderId);
      // refresh
      const data = await getMyOrders(page, size);
      setOrders(data.content || []);
      setTotalPages(data.totalPages || 0);
      const map = {};
      for (const o of data.content || []) {
        try { map[o.orderId] = await getOrderItems(o.orderId); }
        catch { map[o.orderId] = []; }
      }
      setItemsMap(map);
    } catch (e) {
      alert(e.message || 'Cancel failed');
    }
  };

  return (
    <div className="container mt-4">
      <h4>My Orders</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <div className="alert alert-info">Loading...</div>}

      {orders.length === 0 && !loading ? (
        <div className="alert alert-secondary">No orders yet.</div>
      ) : (
        orders.map(o => (
          <div className="card mb-3" key={o.orderId}>
            <div className="card-header d-flex justify-content-between">
              <div>
                <strong>Order #{o.orderId}</strong>
                <span className="ms-3 text-muted">{new Date(o.orderDate).toLocaleString()}</span>
              </div>
              <div>
                <span className={`badge ${o.status === 'cancelled' ? 'bg-danger' : 'bg-success'}`}>{o.status}</span>
              </div>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-sm align-middle">
                  <thead>
                    <tr><th>Product</th><th>Unit Price</th><th>Qty</th><th>Subtotal</th></tr>
                  </thead>
                  <tbody>
                    {(itemsMap[o.orderId] || []).map(it => (
                      <tr key={`${o.orderId}-${it.productId}-${it.productName}`}>
                        <td>{it.productName}</td>
                        <td>₹{(it.unitPrice || 0).toFixed(2)}</td>
                        <td>{it.quantity}</td>
                        <td>₹{(it.subTotal || 0).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan="3" className="text-end fw-bold">Total</td>
                      <td className="fw-bold">₹{(o.totalAmount || 0).toFixed(2)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div className="text-end">
                {o.status === 'pending' && (
                  <button className="btn btn-outline-danger btn-sm" onClick={() => onCancel(o.orderId)}>
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          </div>
        ))
      )}

      <nav className="mt-3">
        <ul className="pagination justify-content-center">
          <li className={`page-item ${page === 0 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPage(p => Math.max(0, p - 1))}>Previous</button>
          </li>
          <li className="page-item disabled"><span className="page-link">Page {page + 1} / {Math.max(1, totalPages)}</span></li>
          <li className={`page-item ${page >= totalPages - 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}>Next</button>
          </li>
          <li className="page-item ms-3">
            <select className="form-select" value={size} onChange={e => { setSize(parseInt(e.target.value)); setPage(0); }}>
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
            </select>
          </li>
        </ul>
      </nav>
    </div>
  );
}
