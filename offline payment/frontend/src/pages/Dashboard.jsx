import React, { useEffect, useState } from 'react';
import { TrendingUp, ShoppingBag, AlertCircle, Package } from 'lucide-react';
import api from '../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        today_sales: 0,
        total_sales: 0,
        todays_invoices_count: 0,
        inventory_stats: { gold_items: 0, silver_items: 0 }
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('billing/dashboard-stats/');
                setStats(response.data);
            } catch (error) {
                console.error("Failed to fetch stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const Widget = ({ title, value, icon: Icon, color }) => (
        <div className="card flex items-center h-32">
            <div className={`p-4 rounded-full ${color} text-white mr-4`}>
                <Icon size={24} />
            </div>
            <div>
                <p className="text-sm text-neutral-500 font-medium uppercase tracking-wider">{title}</p>
                <h3 className="text-2xl font-bold text-neutral-900 mt-1">
                    {loading ? "..." : value}
                </h3>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Widget
                    title="Today's Sales"
                    value={`₹${stats.today_sales}`}
                    icon={TrendingUp}
                    color="bg-green-500"
                />
                <Widget
                    title="Total Revenue"
                    value={`₹${stats.total_sales}`}
                    icon={ShoppingBag}
                    color="bg-primary-500"
                />
                <Widget
                    title="Invoices Today"
                    value={stats.todays_invoices_count}
                    icon={Package}
                    color="bg-blue-500"
                />
                <Widget
                    title="Low Stock (Gold)"
                    value={stats.inventory_stats.gold_items}
                    icon={AlertCircle}
                    color="bg-red-500"
                />
            </div>

            {/* Recent Activity or detailed charts could go here */}
            <div className="card h-96 flex items-center justify-center text-neutral-400">
                Chart Placeholder
            </div>
        </div>
    );
};

export default Dashboard;
