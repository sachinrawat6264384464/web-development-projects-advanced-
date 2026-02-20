import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8003/api/',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to attach token if present
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token'); // We will just simulate auth for now or use basic
        // Since we didn't implement robust JWT fully yet, let's allow basic logic or headers
        // For Basic Auth (Staff/Owner), we might need to send credentials. 
        // Let's assume we store a token or user details.
        if (token) {
            config.headers.Authorization = `Token ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
