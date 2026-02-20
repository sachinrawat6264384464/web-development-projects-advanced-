import React, { createContext, useContext, useState, useEffect } from 'react';
import api from './api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // Auto-login: User is always logged in by default
    const [user, setUser] = useState({ username: 'admin' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Auto-login - no authentication required
        setUser({ username: 'admin' });
        localStorage.setItem('token', 'dummy-token');
    }, []);

    const login = async (username, password) => {
        // Auto-login - always successful
        setUser({ username: username || 'admin' });
        localStorage.setItem('token', 'dummy-token');
        return true;
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refresh');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
