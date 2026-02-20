import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api/',
});

// Request interceptor removed as authentication is bypassed


api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Don't redirect on auth errors since we're bypassing authentication
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default api;
