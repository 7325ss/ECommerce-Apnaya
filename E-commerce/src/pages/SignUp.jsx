
import { useState } from 'react'
import { registerCustomer } from '../services/api'
import { setAuth } from '../utils/auth'
import { useNavigate } from 'react-router-dom'

export default function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phoneNumber, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await registerCustomer({ name, email, password, phoneNumber, address })
      setAuth(res.token, res.role)
      navigate('/')
    } catch (e) {
      setError(e.message || 'Sign up failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-4" style={{maxWidth:640}}>
      <div className="card p-4">
        <h4 className="mb-3">Create account</h4>
        {error && <div className="alert alert-danger">{error}</div>}
        <form className="row g-3" onSubmit={submit}>
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input className="form-control" value={name} onChange={e=>setName(e.target.value)} required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Phone</label>
            <input className="form-control" value={phoneNumber} onChange={e=>setPhone(e.target.value)} />
          </div>
          <div className="col-12">
            <label className="form-label">Address</label>
            <textarea className="form-control" rows="2" value={address} onChange={e=>setAddress(e.target.value)}></textarea>
          </div>
          <div className="col-12 text-end">
            <button className="btn btn-primary" disabled={loading} type="submit">{loading? 'Signing up...' : 'Sign Up'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
