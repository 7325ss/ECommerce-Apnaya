
import { useEffect, useMemo, useState } from 'react'
import { getProducts, addToCart } from '../services/api'
import { isCustomer } from '../utils/auth'
import TypingEffect from '../components/TypingEffect'

export default function PublicProducts() {
  const [q, setQ] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [direction, setDirection] = useState('asc')
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(12)

  const [data, setData] = useState({ content: [], page: 0, size: 12, totalElements: 0, totalPages: 0 })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [addingId, setAddingId] = useState(null)

  const params = useMemo(() => ({ q, minPrice: minPrice || undefined, maxPrice: maxPrice || undefined, sortBy, direction, page, size }), [q, minPrice, maxPrice, sortBy, direction, page, size])

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError('')
    getProducts(params)
      .then(d => { if (mounted) setData(d) })
      .catch(err => setError(err.message || 'Failed to load'))
      .finally(() => mounted && setLoading(false))
    return () => { mounted = false }
  }, [params])

  const handleSearchSubmit = (e) => {
    e.preventDefault(); setPage(0)
  }

  const totalPages = data.totalPages || 0
  const content = data.content || []

  const handleAddToCart = async (id) => {
    setAddingId(id)
    try {
      await addToCart(id, 1)
      alert('Added to cart')
    } catch (e) {
      alert(e.message || 'Add to cart failed')
    } finally {
      setAddingId(null)
    }
  }

  return (
    <div className="container mt-4">
    { isCustomer() && <TypingEffect data="Hi Sanjay, here's your page..."></TypingEffect>}
      <div className="card p-3 mb-3">
        <form className="row g-2 align-items-end" onSubmit={handleSearchSubmit}>
          <div className="col-md-4">
            <label className="form-label">Search</label>
            <input className="form-control" value={q} onChange={e => setQ(e.target.value)} placeholder="name contains" />
          </div>
          <div className="col-md-2">
            <label className="form-label">Min Price</label>
            <input type="number" min="0" className="form-control" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
          </div>
          <div className="col-md-2">
            <label className="form-label">Max Price</label>
            <input type="number" min="0" className="form-control" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
          </div>
          <div className="col-md-2">
            <label className="form-label">Sort By</label>
            <select className="form-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="name">Name</option>
              <option value="price">Price</option>
              <option value="createdAt">Created</option>
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label">Direction</label>
            <select className="form-select" value={direction} onChange={e => setDirection(e.target.value)}>
              <option value="asc">Asc</option>
              <option value="desc">Desc</option>
            </select>
          </div>
          <div className="col-12 text-end">
          </div>
        </form>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading && <div className="alert alert-info">Loading...</div>}

      <div className="row g-3">
        {content.map(p => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={p.productId}>
            <div className="card h-100">
              <img src={p.imageUrl || 'https://via.placeholder.com/300x160?text=No+Image'} className="card-img-top images" alt={p.name} />
              <div className="card-body d-flex flex-column">
                <h6 className="card-title">{p.name}</h6>
                <div className="text-muted small mb-2">{p.categoryName || 'Uncategorized'}</div>
                <p className="card-text flex-grow-1">{p.description?.slice(0, 80)}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-bold">₹{p.price?.toFixed(2)}</span>
                  {isCustomer() && (
                    <button className="btn btn-sm btn-success" disabled={addingId===p.productId} onClick={() => handleAddToCart(p.productId)}>
                      {addingId===p.productId? 'Adding...' : 'Add to Cart'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <nav className="mt-4">
        <ul className="pagination justify-content-center">
          <li className={`page-item ${page===0?'disabled':''}`}>
            <button className="page-link" onClick={() => setPage(p => Math.max(0, p-1))}>Previous</button>
          </li>
          <li className="page-item disabled"><span className="page-link">Page {page+1} / {Math.max(1,totalPages)}</span></li>
          <li className={`page-item ${page>=totalPages-1?'disabled':''}`}>
            <button className="page-link" onClick={() => setPage(p => Math.min(totalPages-1, p+1))}>Next</button>
          </li>
          <li className="page-item ms-3">
            <select className="form-select" value={size} onChange={e => { setSize(parseInt(e.target.value)); setPage(0); }}>
              <option value="8">8</option>
              <option value="12">12</option>
              <option value="24">24</option>
            </select>
          </li>
        </ul>
      </nav>
    </div>
  )
}
