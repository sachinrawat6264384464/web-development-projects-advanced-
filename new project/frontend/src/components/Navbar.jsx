import React from 'react';
import { User, Bell } from 'lucide-react';
import { useAuth } from '../AuthContext';

const Navbar = () => {
    const { user } = useAuth();
    const [status, setStatus] = React.useState('checking');

    React.useEffect(() => {
        const checkStatus = async () => {
            try {
                await api.get('dashboard/');
                setStatus('online');
            } catch (err) {
                setStatus('offline');
            }
        };
        checkStatus();
        const interval = setInterval(checkStatus, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="glass" style={{
            margin: '20px 20px 0 300px',
            padding: '15px 30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Welcome, {user?.username}</h3>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    background: status === 'online' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)',
                    border: `1px solid ${status === 'online' ? 'var(--success)' : 'var(--accent)'}`,
                    fontSize: '11px',
                    fontWeight: '700',
                    color: status === 'online' ? 'var(--success)' : 'var(--accent)'
                }}>
                    <div style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: status === 'online' ? 'var(--success)' : 'var(--accent)',
                        boxShadow: status === 'online' ? '0 0 10px var(--success)' : 'none'
                    }}></div>
                    {status.toUpperCase()}
                </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ position: 'relative' }}>
                    <Bell size={20} color="var(--text-muted)" />
                    <div style={{
                        position: 'absolute',
                        top: '-2px',
                        right: '-2px',
                        width: '8px',
                        height: '8px',
                        background: 'var(--accent)',
                        borderRadius: '50%'
                    }}></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                        width: '35px',
                        height: '35px',
                        borderRadius: '50%',
                        background: '#334155',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <User size={20} color="white" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
