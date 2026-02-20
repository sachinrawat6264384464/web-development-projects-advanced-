import { useState, useEffect } from 'react';
import { reportAPI } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, CreditCard, Activity, Loader2, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const COLORS = ['#2563eb', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444'];

const AnalyticsPage = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await reportAPI.getAnalytics();
                // Formatting dates for charts
                const formattedRevenue = res.data.revenue.map(r => ({
                    ...r,
                    monthName: new Date(r.month).toLocaleDateString('en-US', { month: 'short' })
                }));
                const formattedGrowth = res.data.growth.map(g => ({
                    ...g,
                    monthName: new Date(g.month).toLocaleDateString('en-US', { month: 'short' })
                }));

                setData({
                    revenue: formattedRevenue,
                    growth: formattedGrowth,
                    services: res.data.services
                });
            } catch (err) {
                console.error('Error fetching analytics:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', color: 'var(--text-muted)' }}>
            <Loader2 className="animate-spin" size={48} style={{ marginBottom: '16px' }} />
            <p>Analyzing performance data...</p>
        </div>
    );

    return (
        <div>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Business Visualizations</h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>In-depth analysis of revenue, growth, and service popularity.</p>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '32px' }}>
                <div className="card" style={{ background: 'var(--primary)', color: 'white' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <div style={{ fontSize: '14px', opacity: 0.8 }}>Total Forecast</div>
                            <div style={{ fontSize: '24px', fontWeight: '800', marginTop: '4px' }}>₹1.2M</div>
                        </div>
                        <TrendingUp size={24} style={{ opacity: 0.8 }} />
                    </div>
                </div>
                <div className="card">
                    <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Retention Rate</div>
                    <div style={{ fontSize: '24px', fontWeight: '800', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        84%
                        <span style={{ fontSize: '12px', color: '#10b981', display: 'flex', alignItems: 'center' }}>
                            <ArrowUpRight size={14} /> +2.1%
                        </span>
                    </div>
                </div>
                <div className="card">
                    <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Conversion</div>
                    <div style={{ fontSize: '24px', fontWeight: '800', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        12.5%
                        <span style={{ fontSize: '12px', color: '#ef4444', display: 'flex', alignItems: 'center' }}>
                            <ArrowDownRight size={14} /> -0.4%
                        </span>
                    </div>
                </div>
                <div className="card">
                    <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>ARPU</div>
                    <div style={{ fontSize: '24px', fontWeight: '800', marginTop: '4px' }}>₹4,250</div>
                </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
                {/* Revenue Trend */}
                <div className="card">
                    <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>Revenue Performance (6 Months)</h3>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data?.revenue}>
                                <defs>
                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="monthName" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <Tooltip />
                                <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Service Popularity */}
                <div className="card">
                    <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>Top Services Breakdown</h3>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data?.services}
                                    dataKey="count"
                                    nameKey="service_name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                >
                                    {data?.services.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
                        {data?.services.map((s, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: COLORS[i % COLORS.length] }}></div>
                                    {s.service_name}
                                </div>
                                <div style={{ fontWeight: '600' }}>{s.count}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Member Growth */}
                <div className="card" style={{ gridColumn: 'span 2' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '24px' }}>New Member Acquisition</h3>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data?.growth}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="monthName" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <Tooltip cursor={{ fill: 'rgba(37, 99, 235, 0.05)' }} />
                                <Bar dataKey="newMembers" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;
