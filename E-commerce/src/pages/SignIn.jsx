
import { useState } from 'react'
import { loginAdmin, loginCustomer } from '../services/api'
import { setAuth } from '../utils/auth'
import { useNavigate } from 'react-router-dom'


export default function SignIn() {
  const [role, setRole] = useState('customer')
  const [email, setEmail] = useState('')
  const [usernameOrEmail, setUsernameOrEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      let res, userEmail;
      if (role === 'admin') {
        res = await loginAdmin({ usernameOrEmail, password })
      } else {
        res = await loginCustomer({ email, password })
      }
      setAuth(res.token, res.role)
    
      navigate(role === 'admin' ? '/admin/products' : '/')
    } catch (e) {
      setError(e.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-4" style={{maxWidth:520}}>
      <div className="card p-4">
        <h4 className="mb-3">Sign In</h4>
        <div className="btn-group mb-3" role="group">
          <input type="radio" className="btn-check" name="role" id="roleCustomer" autoComplete="off" checked={role==='customer'} onChange={()=>setRole('customer')} />
          <label className="btn btn-outline-primary" htmlFor="roleCustomer">Customer</label>
          <input type="radio" className="btn-check" name="role" id="roleAdmin" autoComplete="off" checked={role==='admin'} onChange={()=>setRole('admin')} />
          <label className="btn btn-outline-secondary" htmlFor="roleAdmin">Admin</label>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={submit} className="row g-3">
          {role === 'customer' ? (
            <div className="col-12">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" value={email} onChange={e=>setEmail(e.target.value)} required />
            </div>
          ) : (
            <div className="col-12">
              <label className="form-label">Username or Email</label>
              <input className="form-control" value={usernameOrEmail} onChange={e=>setUsernameOrEmail(e.target.value)} required />
            </div>
          )}

          <div className="col-12">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>

          <div className="col-12 text-end">
            <button className="btn btn-primary" disabled={loading} type="submit">{loading? 'Signing in...' : 'Sign In'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export function getUserMail() {
  return userEmail;
}