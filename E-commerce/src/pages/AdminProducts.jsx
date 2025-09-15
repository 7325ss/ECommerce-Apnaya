
import { useEffect, useState } from 'react'
import { adminCreateProduct, adminDeleteProduct, adminUpdateProduct, getProducts } from '../services/api'
import { getRole } from '../utils/auth'
import { useNavigate } from 'react-router-dom'
import TypingEffect from '../components/TypingEffect'

export default function AdminProducts() {
  const navigate = useNavigate()
  const [list, setList] = useState({ content: [], totalPages: 0, page: 0 })
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)
  const [q, setQ] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [direction, setDirection] = useState('asc')

  const blank = { name:'', description:'', price:'', stockQuantity:'', categoryId:'', imageUrl:'' }
  const [form, setForm] = useState(blank)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (getRole() !== 'ROLE_ADMIN') {
      navigate('/login')
      return
    }
  }, [navigate])

  useEffect(() => {
    getProducts({ q, page, size, sortBy, direction })
      .then(setList)
      .catch(err => setError(err.message || 'Failed to load'))
  }, [q, page, size, sortBy, direction])

  const refresh = () => {
    getProducts({ q, page, size, sortBy, direction }).then(setList)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      const dto = {
        name: form.name,
        description: form.description,
        price: parseFloat(form.price),
        stockQuantity: form.stockQuantity ? parseInt(form.stockQuantity) : 0,
        categoryId: form.categoryId ? parseInt(form.categoryId) : null,
        imageUrl: form.imageUrl || null
      }
      if (editingId) {
        await adminUpdateProduct(editingId, dto)
      } else {
        await adminCreateProduct(dto)
      }
      setForm(blank)
      setEditingId(null)
      refresh()
    } catch (e) {
      alert(e.message || 'Save failed')
    }
  }

  const onEdit = (p) => {
    setEditingId(p.productId)
    setForm({
      name: p.name || '',
      description: p.description || '',
      price: p.price || '',
      stockQuantity: p.stockQuantity || '',
      categoryId: p.categoryId || '',
      imageUrl: p.imageUrl || ''
    })
  }

  const onDelete = async (id) => {
    if (!confirm('Delete product?')) return
    try {
      await adminDeleteProduct(id)
      refresh()
    } catch (e) {
      alert(e.message || 'Delete failed')
    }
  }
  const text = "Hello, Sandeep! Here is your dashboard...";

  return (
    <div className="container mt-4">
      <TypingEffect data={text} />
      {/* <h2 id="typing">{text}</h2> */}
      <h4>Admin: Manage Products</h4>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card p-3 mb-3">
        <form className="row g-2" onSubmit={onSubmit}>
          <div className="col-md-3">
            <label className="form-label">Name</label>
            <input className="form-control" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
          </div>
          <div className="col-md-3">
            <label className="form-label">Price</label>
            <input type="number" step="0.01" className="form-control" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required />
          </div>
          <div className="col-md-2">
            <label className="form-label">Stock</label>
            <input type="number" className="form-control" value={form.stockQuantity} onChange={e=>setForm({...form,stockQuantity:e.target.value})} />
          </div>
          <div className="col-md-2">
            <label className="form-label">Category ID</label>
            <input type="number" className="form-control" value={form.categoryId} onChange={e=>setForm({...form,categoryId:e.target.value})} />
          </div>
          <div className="col-md-4">
            <label className="form-label">Image URL</label>
            <input className="form-control" value={form.imageUrl} onChange={e=>setForm({...form,imageUrl:e.target.value})} />
          </div>
          <div className="col-12">
            <label className="form-label">Description</label>
            <textarea className="form-control" rows="2" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}></textarea>
          </div>
          <div className="col-12 text-end">
            <button className="btn btn-primary" type="submit">{editingId? 'Update' : 'Add'} Product</button>
            {editingId && <button type="button" className="btn btn-secondary ms-2" onClick={()=>{setEditingId(null);setForm(blank)}}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="card p-3 mb-3">
        <div className="row g-2 align-items-end">
          <div className="col-md-4">
            <label className="form-label">Search</label>
            <input className="form-control" value={q} onChange={e=>{setQ(e.target.value); setPage(0);}} placeholder="name contains" />
          </div>
          <div className="col-md-2">
            <label className="form-label">Sort By</label>
            <select className="form-select" value={sortBy} onChange={e=>setSortBy(e.target.value)}>
              <option value="name">Name</option>
              <option value="price">Price</option>
              <option value="createdAt">Created</option>
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label">Direction</label>
            <select className="form-select" value={direction} onChange={e=>setDirection(e.target.value)}>
              <option value="asc">Asc</option>
              <option value="desc">Desc</option>
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label">Page Size</label>
            <select className="form-select" value={size} onChange={e=>{setSize(parseInt(e.target.value)); setPage(0);}}>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead><tr><th>Name</th><th>Price</th><th>Stock</th><th>Category</th><th></th></tr></thead>
          <tbody>
            {list.content.map(p => (
              <tr key={p.productId}>
                <td>{p.name}</td>
                <td>₹{p.price?.toFixed(2)}</td>
                <td>{p.stockQuantity}</td>
                <td>{p.categoryName || p.categoryId || '-'}</td>
                <td className="text-end">
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={()=>onEdit(p)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={()=>onDelete(p.productId)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <nav className="mt-3">
        <ul className="pagination justify-content-center">
          <li className={`page-item ${page===0?'disabled':''}`}>
            <button className="page-link" onClick={()=>setPage(p=>Math.max(0,p-1))}>Previous</button>
          </li>
          <li className="page-item disabled"><span className="page-link">Page {page+1} / {Math.max(1,list.totalPages||0)}</span></li>
          <li className={`page-item ${page >= (list.totalPages||1)-1 ? 'disabled':''}`}>
            <button className="page-link" onClick={()=>setPage(p=>Math.min((list.totalPages||1)-1, p+1))}>Next</button>
          </li>
        </ul>
      </nav>
    </div>
  )
}
