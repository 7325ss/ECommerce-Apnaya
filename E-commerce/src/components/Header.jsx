
import { Link, useNavigate } from 'react-router-dom'
import { clearAuth, getRole, isCustomer, isAdmin } from '../utils/auth'


export default function Header() {
  const navigate = useNavigate()
  const role = getRole()

  const handleLogout = () => {
    clearAuth()
    navigate('/')
  }

  

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src="../../Public/logo.png" alt="logo" />
          <span>Apanaya</span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarsExample07" aria-controls="navbarsExample07" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarsExample07">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link" to="/">Products</Link></li>
            {isCustomer() && (
              <>
              <li className="nav-item"><Link className="nav-link" to="/cart">Cart</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/orders">Orders</Link></li>
              </>
            )}
            {isAdmin() && (
              <li className="nav-item"><Link className="nav-link" to="/admin/products">Admin</Link></li>
            )}
          </ul>
          <ul className="navbar-nav ms-auto">
            {!role && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/login">Sign In</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/signup">Sign Up</Link></li>
              </>
            )}
            {role && (
              <>
                <li className="nav-item"><span className="navbar-text me-3 badge bg-secondary">{role.replace("ROLE_",'')=='ADMIN'? "Sandeep".toUpperCase() : "Sanjay".toUpperCase()}</span></li>
                <li className="nav-item"><button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}
