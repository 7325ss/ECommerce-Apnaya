
const KEY_TOKEN = 'auth_token';
const KEY_ROLE = 'auth_role';

export function setAuth(token, role) {
  localStorage.setItem(KEY_TOKEN, token);
  localStorage.setItem(KEY_ROLE, role);
}
export function clearAuth() {
  localStorage.removeItem(KEY_TOKEN);
  localStorage.removeItem(KEY_ROLE);
}
export function getToken() {
  return localStorage.getItem(KEY_TOKEN);
}
export function getRole() {
  return localStorage.getItem(KEY_ROLE);
}
export function isCustomer() { return getRole() === 'ROLE_CUSTOMER' }
export function isAdmin() { return getRole() === 'ROLE_ADMIN' }

export async function authFetch(url, options = {}) {
  const token = getToken();
  const headers = new Headers(options.headers || {});
  if (token) headers.set('Authorization', `Bearer ${token}`);
  return fetch(url, { ...options, headers })
}
