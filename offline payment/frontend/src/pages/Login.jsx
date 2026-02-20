import React, { useState } from 'react';
import { Shield, Key, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate login for now or hit API if ready
        try {
            // await api.post('token/', credentials); // Endpoint not yet fully setup with JWT in backend log
            localStorage.setItem('token', 'simulated-token');
            navigate('/');
        } catch (error) {
            console.error(error);
            alert("Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-primary-500 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-600 rounded-full blur-[120px]"></div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-2xl w-full max-w-md relative z-10">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-400 to-yellow-600 rounded-full mb-4 shadow-lg">
                        <Shield className="text-white" size={32} />
                    </div>
                    <h1 className="text-3xl font-serif font-bold text-white mb-2">Welcome Back</h1>
                    <p className="text-neutral-400">Jewellery Shop Management System</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-1.5 ml-1">Username</label>
                        <div className="relative group">
                            <User className="absolute left-3 top-3 text-neutral-500 group-focus-within:text-primary-400 transition-colors" size={20} />
                            <input
                                type="text"
                                className="w-full bg-neutral-800/50 border border-neutral-700 text-white pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all placeholder-neutral-600"
                                placeholder="Enter username"
                                value={credentials.username}
                                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-neutral-300 mb-1.5 ml-1">Password</label>
                        <div className="relative group">
                            <Key className="absolute left-3 top-3 text-neutral-500 group-focus-within:text-primary-400 transition-colors" size={20} />
                            <input
                                type="password"
                                className="w-full bg-neutral-800/50 border border-neutral-700 text-white pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all placeholder-neutral-600"
                                placeholder="Enter password"
                                value={credentials.password}
                                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-primary-600 to-yellow-600 hover:from-primary-500 hover:to-yellow-500 text-white font-bold py-3.5 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Authenticating...' : 'Sign In To Dashboard'}
                    </button>
                </form>

                <div className="mt-8 text-center text-xs text-neutral-500">
                    &copy; 2024 Licensed Software
                </div>
            </div>
        </div>
    );
};

export default Login;
