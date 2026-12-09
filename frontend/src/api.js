// API service layer — talks to the Express backend.
// In dev, Vite proxies /api -> http://localhost:5000 (see vite.config.js).
// In production, set VITE_API_URL to the real backend origin, e.g.
//   http://localhost:5000/api/products

const BASE_URL = import.meta.env.VITE_API_URL || '/api/products';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed with status ${res.status}`;
    try {
      const data = await res.json();
      if (data && data.message) message = data.message;
    } catch {
      // ignore non-JSON error bodies
    }
    throw new Error(message);
  }

  return res.json();
}

// GET /api/products
export const getProducts = () => request('');

// GET /api/products/:id
export const getProductById = (id) => request(`/${id}`);

// POST /api/products
export const createProduct = (product) =>
  request('/', {
    method: 'POST',
    body: JSON.stringify(product),
  });

// PUT /api/products/:id
export const updateProduct = (id, product) =>
  request(`/${id}`, {
    method: 'PUT',
    body: JSON.stringify(product),
  });

// DELETE /api/products/:id
export const deleteProduct = (id) =>
  request(`/${id}`, { method: 'DELETE' });
