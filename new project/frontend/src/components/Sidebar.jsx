import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Box, List, ArrowUpRight, Settings, LogOut, Package } from 'lucide-react';
import { useAuth } from '../AuthContext';

const Sidebar = () => {
    const { logout } = useAuth();

    const navItems = [
        { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
        { name: 'Products', path: '/products', icon: <Box size={20} /> },
        { name: 'Inventory', path: '/inventory', icon: <Package size={20} /> },
        { name: 'Categories', path: '/categories', icon: <List size={20} /> },
        { name: 'Transactions', path: '/transactions', icon: <ArrowUpRight size={20} /> },
        { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
    ];

    return (
        <div className="glass" style={{
            width: '260px',
            height: 'calc(100vh - 40px)',
            margin: '20px',
            padding: '20px',
            position: 'fixed',
            zIndex: 100
        }}>
            <div style={{ marginBottom: '40px', padding: '0 10px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary)' }}>STOCKER</h2>
            </div>

            <nav>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            borderRadius: '10px',
                            textDecoration: 'none',
                            color: isActive ? 'white' : 'var(--text-muted)',
                            background: isActive ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                            marginBottom: '8px',
                            transition: 'all 0.3s ease'
                        })}
                    >
                        {item.icon}
                        <span style={{ fontWeight: '500' }}>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div style={{ position: 'absolute', bottom: '20px', width: 'calc(100% - 40px)' }}>
                <button
                    onClick={logout}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 16px',
                        width: '100%',
                        background: 'transparent',
                        color: 'var(--accent)',
                        textAlign: 'left',
                        border: 'none',
                        outline: 'none',
                        cursor: 'pointer'
                    }}
                >
                    <LogOut size={20} />
                    <span style={{ fontWeight: '500' }}>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
