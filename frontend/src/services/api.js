import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const fetchProducts = () => api.get('/products');

export const getCart = () => api.get('/cart');
export const addToCart = (productId, quantity) => api.post('/cart', { productId, quantity });
export const removeFromCart = (productId) => api.delete(`/cart/${productId}`);
export const checkout = (customerDetails) => {
  console.log('API SERVICE: Calling checkout...');
  const response = api.post('/cart/checkout', customerDetails);
  
  // This will show us the raw axios response
  response.then(res => console.log('API SERVICE: Response received:', res));
  
  return response;
};
export const updateCartQuantity = (productId, quantity) => api.patch('/cart', { productId, quantity });