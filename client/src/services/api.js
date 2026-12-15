const RAW_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, status = 0, errors = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  };

  let response;
  try {
    response = await fetch(url, config);
  } catch {
    throw new ApiError(
      'Unable to reach the server. Please make sure the backend API is running.',
      0
    );
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    const message =
      data?.message ||
      `Request failed with status ${response.status}. Please try again.`;
    throw new ApiError(message, response.status, data?.errors || {});
  }

  return data;
}

export function fetchProducts(search = '', category = '') {
  const params = new URLSearchParams();
  const trimmedSearch = search.trim();
  const trimmedCategory = category.trim();

  if (trimmedSearch) {
    params.set('search', trimmedSearch);
  }
  if (trimmedCategory && trimmedCategory.toLowerCase() !== 'all') {
    params.set('category', trimmedCategory);
  }

  const queryString = params.toString();
  return request(`/products${queryString ? `?${queryString}` : ''}`);
}

export function fetchProductById(id) {
  return request(`/products/${encodeURIComponent(id)}`);
}

export function createProduct(payload) {
  return request('/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateProduct(id, payload) {
  return request(`/products/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteProduct(id) {
  return request(`/products/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export function fetchDashboard() {
  return request('/dashboard');
}
