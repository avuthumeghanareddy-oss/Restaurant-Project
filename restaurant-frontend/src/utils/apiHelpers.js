import { showError } from '../components/ErrorNotification';

const API_BASE_URL = 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const handleApiError = (error, defaultMessage = 'Something went wrong') => {
  const message = error.message || defaultMessage;
  showError(message);
  throw new Error(message);
};

const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  } catch (error) {
    handleApiError(error);
  }
};

// Auth API functions
export const registerUser = async (userData) => {
  return apiRequest('/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  });
};

export const loginUser = async (credentials) => {
  return apiRequest('/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  });
};

// Menu API functions
export const getMenuItems = async (category, search) => {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (search) params.append('search', search);
  
  return apiRequest(`/menu?${params}`);
};

export const getCategories = async () => {
  return apiRequest('/categories');
};

// Cart API functions
export const addToCart = async (itemId, quantity = 1) => {
  return apiRequest('/cart/add', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ itemId, quantity })
  });
};

export const getCart = async () => {
  return apiRequest('/cart', {
    headers: getAuthHeaders()
  });
};

export const updateCartItem = async (itemId, quantity) => {
  return apiRequest('/cart/update', {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ itemId, quantity })
  });
};

export const removeFromCart = async (itemId) => {
  return apiRequest(`/cart/remove/${itemId}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
};