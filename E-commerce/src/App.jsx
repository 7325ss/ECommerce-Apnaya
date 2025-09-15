
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import PublicProducts from './pages/PublicProducts'
import Cart from './pages/Cart'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import AdminProducts from './pages/AdminProducts'
import { getRole } from './utils/auth'
import Orders from './pages/Orders';

function RequireRole({ children, role }) {
  const current = getRole()
  if (!current || current !== role) {
    return <Navigate to="/login" replace />
  }
  return children
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<PublicProducts />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/cart" element={<RequireRole role="ROLE_CUSTOMER"><Cart /></RequireRole>} />
        <Route path="/orders" element={<RequireRole role="ROLE_CUSTOMER"><Orders /></RequireRole>} />
        <Route path="/admin/products" element={<RequireRole role="ROLE_ADMIN"><AdminProducts /></RequireRole>} />
        <Route path="*" element={<div className="container mt-4">You found 404 Not found. To find the find that you wanted to find, please find Mr. Bharath...</div>} />
      </Routes>
    </>
  )
}
