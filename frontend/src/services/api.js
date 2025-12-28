import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api/v1', // Assuming Gateway or individual ports
});

// For Microservices, we might need different base URLs or a Gateway.
// Plan assumed Gateway or Proxy. 
// If no gateway, we point to specific services.
// Let's implement a helper to switch services.

const SERVICES = {
    AUTH: 'http://localhost:8081/api/v1/auth',
    PRODUCT: 'http://localhost:8082/api/v1/product',
    ORDER: 'http://localhost:8083/api/v1/order',
    PAYMENT: 'http://localhost:8084/api/v1/payment', // If needed
};

// Auth Service
export const login = (credentials) => axios.post(`${SERVICES.AUTH}/authenticate`, credentials);
export const register = (userData) => axios.post(`${SERVICES.AUTH}/register`, userData);

// Product Service
export const getProducts = () => axios.get(`${SERVICES.PRODUCT}`);
export const getProductById = (id) => axios.get(`${SERVICES.PRODUCT}/${id}`);
export const createProduct = (product, token) => axios.post(`${SERVICES.PRODUCT}`, product, {
    headers: { Authorization: `Bearer ${token}` }
});

// Order Service
export const placeOrder = (orderData, token) => axios.post(`${SERVICES.ORDER}`, orderData, {
    headers: { Authorization: `Bearer ${token}` }
});

export default SERVICES;
