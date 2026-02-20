import axios from 'axios';

// Directly connecting to the Django backend on port 8004
const API_URL = 'http://127.0.0.1:8004/api/';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Token ${token}`;
    }
    return config;
});

export const authAPI = {
    login: (credentials) => api.post('auth/login', credentials),
    register: (data) => api.post('auth/register', data),
};

export const usersAPI = {
    getUsers: () => api.get('users/'),
    getUser: (id) => api.get(`users/${id}/`),
};

export const plansAPI = {
    getPlans: () => api.get('plans/'),
    createPlan: (data) => api.post('plans/', data),
    deletePlan: (id) => api.delete(`plans/${id}/`),
};

export const membershipAPI = {
    getMemberships: () => api.get('memberships/'),
    createMembership: (data) => api.post('memberships/', data),
    renewMembership: (id) => api.post(`memberships/${id}/renew/`),
    registerPublic: (data) => api.post('memberships/register_public/', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    activateMembership: (id) => api.post(`memberships/${id}/activate/`),
    deleteMembership: (id) => api.delete(`memberships/${id}/`),
};

export const appointmentAPI = {
    getAppointments: () => api.get('appointments/'),
    bookAppointment: (data) => api.post('appointments/', data),
    updateStatus: (id, status) => api.patch(`appointments/${id}/`, { status }),
    getSlots: () => api.get('appointments/get_slots/'),
    bookPublic: (data) => api.post('appointments/book_public/', data),
    deleteAppointment: (id) => api.delete(`appointments/${id}/`),
};

export const paymentAPI = {
    getPayments: () => api.get('payments/'),
    recordPayment: (data) => api.post('payments/', data),
};

export const reportAPI = {
    getDashboardSummary: () => api.get('reports/dashboard-summary/'),
    getAnalytics: () => api.get('reports/analytics/'),
};

export default api;
