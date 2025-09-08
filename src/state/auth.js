const AUTH_KEY = 'auth_user';

export function login({ username }) {
  localStorage.setItem(AUTH_KEY, JSON.stringify({ username, at: Date.now() }));
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
}

export function isAuthenticated() {
  return !!localStorage.getItem(AUTH_KEY);
}

export function currentUser() {
  const raw = localStorage.getItem(AUTH_KEY);
  try { return raw ? JSON.parse(raw) : null; } catch { return null; }
}
