import React, { useState, useEffect } from 'react';
import api from '../api';
import { Package, ShoppingCart, AlertCircle, DollarSign, PlusCircle, ArrowUpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const DashboardCard = ({ title, value, icon, color, subText }) => (
    <div className="glass" style={{ padding: '24px', flex: 1, minWidth: '240px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '14px', fontWeight: '500' }}>{title}</span>
            <div style={{ color }}>{icon}</div>
        </div>
        <h3 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '5px' }}>{value}</h3>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{subText}</span>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState({
        total_products: 0,
        total_stock: 0,
        low_stock_count: 0,
        today_sales: 0,
        monthly_sales: 0
    });

    const fetchStats = async () => {
        try {
            const response = await api.get('dashboard/');
            setStats(response.data);
        } catch (error) {
            console.error('Error fetching dashboard stats', error);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <div style={{ marginLeft: '300px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Dashboard</h2>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={fetchStats} className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'var(--text-muted)' }}>
                        Refresh
                    </button>
                    <Link to="/products" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                        <PlusCircle size={18} /> Add Product
                    </Link>
                    <Link to="/transactions" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', background: 'var(--success)' }}>
                        <ArrowUpCircle size={18} /> Stock In
                    </Link>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '40px' }}>
                <DashboardCard
                    title="Total Products"
                    value={stats.total_products}
                    icon={<Package size={24} />}
                    color="var(--primary)"
                    subText="Items in catalog"
                />
                <DashboardCard
                    title="Stock Quantity"
                    value={stats.total_stock}
                    icon={<ShoppingCart size={24} />}
                    color="#38bdf8"
                    subText="Available units"
                />
                <DashboardCard
                    title="Low Stock"
                    value={stats.low_stock_count}
                    icon={<AlertCircle size={24} />}
                    color="var(--accent)"
                    subText="Requires attention"
                />
                <DashboardCard
                    title="Today's Sales"
                    value={`$${stats.today_sales}`}
                    icon={<DollarSign size={24} />}
                    color="var(--success)"
                    subText="Revenue today"
                />
            </div>

            <div className="glass" style={{ padding: '30px' }}>
                <h3 style={{ marginBottom: '20px' }}>Quick Overview</h3>
                <p style={{ color: 'var(--text-muted)' }}>Welcome to your stock management portal. Everything is running smoothly.</p>
            </div>
        </div>
    );
};

export default Dashboard;
