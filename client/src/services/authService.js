import api from './api';

export const loginAdmin = (payload) => api.post('/auth/login', payload);
