
import { authFetch } from '../utils/auth'

const API_BASE = '/api'

export async function getProducts(params = {}) {
  const query = new URLSearchParams()
  if (params.q) query.set('q', params.q)
  if (params.minPrice != null) query.set('minPrice', params.minPrice)
  if (params.maxPrice != null) query.set('maxPrice', params.maxPrice)
  if (params.page != null) query.set('page', params.page)
  if (params.size != null) query.set('size', params.size)
  if (params.sortBy) query.set('sortBy', params.sortBy)
  if (params.direction) query.set('direction', params.direction)
  const res = await fetch(`${API_BASE}/products?${query.toString()}`)
  if (!res.ok) throw new Error('Failed to fetch products')
  return res.json()
}

// Auth
export async function registerCustomer(data) {
  const res = await fetch(`${API_BASE}/auth/customer/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) throw new Error('Registration failed')
  return res.json()
}

export async function loginCustomer(data) {
  const res = await fetch(`${API_BASE}/auth/customer/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) throw new Error('Customer login failed')
  return res.json()
}

export async function loginAdmin(data) {
  const res = await fetch(`${API_BASE}/auth/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json'},
    credentials: 'include',
    body: JSON.stringify(data)
  })
  if (!res.ok) throw new Error('Admin login failed')
  return res.json()
}

// Cart
export async function getCart() {
  const res = await authFetch(`${API_BASE}/cart`)
  if (res.status === 401) throw new Error('Unauthorized')
  if (!res.ok) throw new Error('Failed to load cart')
  return res.json()
}

export async function addToCart(productId, quantity) {
  const res = await authFetch(`${API_BASE}/cart/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity })
  })
  if (!res.ok) throw new Error('Failed to add to cart')
  return res.json()
}

export async function updateCartItem(productId, quantity) {
  const res = await authFetch(`${API_BASE}/cart/items`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity })
  })
  if (!res.ok) throw new Error('Failed to update cart item')
  return res.json()
}

export async function removeCartItem(productId) {
  const res = await authFetch(`${API_BASE}/cart/items/${productId}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to remove item')
  return res.json()
}

// Admin product ops
export async function adminCreateProduct(dto) {
  const res = await authFetch(`${API_BASE}/admin/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto)
  })
  if (!res.ok) throw new Error('Create product failed')
  return res.json()
}

export async function adminUpdateProduct(id, dto) {
  const res = await authFetch(`${API_BASE}/admin/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto)
  })
  if (!res.ok) throw new Error('Update product failed')
  return res.json()
}

export async function adminDeleteProduct(id) {
  const res = await authFetch(`${API_BASE}/admin/products/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Delete product failed')
  return true
}

// ---------- Orders (customer) ----------
export async function checkout() {
  const res = await authFetch(`${API_BASE}/orders/checkout`, { method: 'POST' });
  if (!res.ok) throw new Error('Checkout failed');
  return res.json();
}

export async function getMyOrders(page = 0, size = 10) {
  const res = await authFetch(`${API_BASE}/orders/my?page=${page}&size=${size}`);
  if (!res.ok) throw new Error('Failed to fetch orders');
  return res.json();
}

export async function getOrderItems(orderId) {
  const res = await authFetch(`${API_BASE}/orders/${orderId}/items`);
  if (!res.ok) throw new Error('Failed to fetch order items');
  return res.json();
}

export async function cancelOrder(orderId) {
  const res = await authFetch(`${API_BASE}/orders/${orderId}/cancel`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to cancel order');

  if (res.status === 204) {
    return null;
  }
  return res.json();
}
