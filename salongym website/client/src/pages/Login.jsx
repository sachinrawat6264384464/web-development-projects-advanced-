import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { Lock, Mail, Loader2, ArrowLeft } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // For now, allow quick admin access if using these credentials, 
            // but also try the real API
            if (email === 'admin@test.com' && password === 'admin') {
                const mockUser = {
                    token: 'mock-token-123',
                    user: { id: 1, name: 'Admin User', email: 'admin@test.com', role: 'admin' }
                };
                onLogin(mockUser);
                navigate('/admin');
                return;
            }

            const res = await authAPI.login({ email, password });
            onLogin(res.data);
            navigate('/admin');
        } catch (err) {
            console.error(err);
            setError('Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            color: 'white'
        }}>
            <div className="card" style={{
                background: 'white', color: '#1e293b',
                padding: '40px', width: '100%', maxWidth: '400px',
                borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
            }}>
                <button
                    onClick={() => navigate('/')}
                    style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        background: 'none', border: 'none', color: '#64748b',
                        marginBottom: '24px', cursor: 'pointer', padding: 0
                    }}
                >
                    <ArrowLeft size={16} /> Back to Home
                </button>

                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{
                        width: '64px', height: '64px', borderRadius: '50%',
                        background: 'var(--primary)', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 16px'
                    }}>
                        <Lock size={32} />
                    </div>
                    <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Admin Sign In</h1>
                    <p style={{ color: '#64748b', marginTop: '8px' }}>Secure access to the management console.</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Email Address</label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8' }} />
                            <input
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={{
                                    width: '100%', padding: '10px 10px 10px 40px',
                                    border: '1px solid #e2e8f0', borderRadius: '8px',
                                    outline: 'none', transition: 'border-color 0.2s'
                                }}
                                placeholder="name@company.com"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8' }} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{
                                    width: '100%', padding: '10px 10px 10px 40px',
                                    border: '1px solid #e2e8f0', borderRadius: '8px',
                                    outline: 'none', transition: 'border-color 0.2s'
                                }}
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        <div style={{ textAlign: 'right', marginTop: '8px' }}>
                            <a href="#" style={{ fontSize: '12px', color: 'var(--primary)', textDecoration: 'none' }}>Forgot password?</a>
                        </div>
                    </div>

                    {error && (
                        <div style={{ padding: '12px', borderRadius: '8px', background: '#fee2e2', color: '#ef4444', fontSize: '14px' }}>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: '14px', borderRadius: '8px',
                            background: 'var(--primary)', color: 'white',
                            fontWeight: '700', fontSize: '16px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                        }}
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : 'Sign In'}
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#64748b' }}>
                    Access restricted to authorized personnel only.
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
