import { LayoutDashboard, Users, Calendar, CreditCard, LogOut, Award, BarChart3, Sun, Moon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ onLogout, user, theme, toggleTheme }) => {
    const menuItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Memberships', path: '/memberships', icon: Award },
        { name: 'Appointments', path: '/appointments', icon: Calendar },
        { name: 'Payments', path: '/payments', icon: CreditCard },
        { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    ];

    const filteredMenu = menuItems;

    return (
        <header className="sidebar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'var(--primary)', color: 'white', padding: '6px', borderRadius: '6px' }}>
                    <Award size={20} />
                </div>
                <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary)', letterSpacing: '-0.025em' }}>SalonGym</h2>
            </div>

            <nav style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <NavLink
                    to="/admin"
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        textDecoration: 'none',
                        color: 'var(--text-muted)',
                        fontSize: '14px',
                        fontWeight: '600',
                        transition: 'all 0.2s'
                    }}
                >
                    <LayoutDashboard size={18} />
                    <span>Dashboard</span>
                </NavLink>
                {filteredMenu.slice(1).map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '8px 16px',
                            borderRadius: '6px',
                            textDecoration: 'none',
                            color: 'var(--text-muted)',
                            fontSize: '14px',
                            fontWeight: '600',
                            transition: 'all 0.2s'
                        }}
                    >
                        <item.icon size={18} />
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>
                    Hello, {user?.name?.split(' ')[0] || 'Admin'}
                </div>
                <button
                    onClick={toggleTheme}
                    style={{
                        padding: '6px',
                        background: 'var(--border)',
                        color: 'var(--text-main)',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                >
                    {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                </button>
                <button
                    onClick={onLogout}
                    style={{
                        padding: '6px',
                        background: '#fee2e2',
                        color: '#ef4444',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    title="Logout"
                >
                    <LogOut size={18} />
                </button>
            </div>
        </header>
    );
};

export default Sidebar;
