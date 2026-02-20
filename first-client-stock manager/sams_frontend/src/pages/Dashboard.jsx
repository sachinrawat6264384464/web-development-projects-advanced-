import { useEffect, useState } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { Package, TrendingUp, AlertTriangle, Activity } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('dashboard/stats/');
                setStats(response.data);
            } catch (error) {
                console.error("Failed to fetch stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <Layout><div className="flex justify-center p-20">Loading...</div></Layout>;

    return (
        <Layout>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-4 bg-blue-50 text-blue-600 rounded-xl">
                        <Package size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Total Stock</p>
                        <h3 className="text-2xl font-bold text-slate-900">{stats?.total_stock || 0}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-4 bg-green-50 text-green-600 rounded-xl">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Today's Sales</p>
                        <h3 className="text-2xl font-bold text-slate-900">₹{stats?.today_sales || 0}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-4 bg-purple-50 text-purple-600 rounded-xl">
                        <Package size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500">Total Products</p>
                        <h3 className="text-2xl font-bold text-slate-900">{stats?.total_products || 0}</h3>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Low Stock Alert */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex items-center gap-2">
                        <AlertTriangle className="text-amber-500" size={20} />
                        <h3 className="font-bold text-slate-800">Low Stock Alerts</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-500 text-sm">
                                <tr>
                                    <th className="p-4 font-medium">Product</th>
                                    <th className="p-4 font-medium">Size</th>
                                    <th className="p-4 font-medium text-right">Qty</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {stats?.low_stock_items?.map((item, index) => (
                                    <tr key={index} className="hover:bg-slate-50">
                                        <td className="p-4 text-slate-700 font-medium">
                                            {item.product__name}
                                            <span className="text-xs text-slate-400 block">{item.product__school}</span>
                                        </td>
                                        <td className="p-4 text-slate-600">
                                            <span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold">
                                                {item.size}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right text-red-600 font-bold">{item.quantity}</td>
                                    </tr>
                                ))}
                                {(!stats?.low_stock_items || stats.low_stock_items.length === 0) && (
                                    <tr>
                                        <td colSpan="3" className="p-8 text-center text-slate-400">All stocks are healthy!</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Activities */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex items-center gap-2">
                        <Activity className="text-blue-500" size={20} />
                        <h3 className="font-bold text-slate-800">Recent Activities</h3>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {stats?.recent_activities?.map((activity) => (
                            <div key={activity.id} className="p-4 flex items-start gap-4 hover:bg-slate-50">
                                <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${activity.action_type === 'SALE' ? 'bg-green-500' :
                                        activity.action_type === 'STOCK_IN' ? 'bg-blue-500' : 'bg-slate-300'
                                    }`} />
                                <div>
                                    <p className="text-slate-700 text-sm font-medium">{activity.description}</p>
                                    <p className="text-slate-400 text-xs mt-1">
                                        {new Date(activity.timestamp).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;
