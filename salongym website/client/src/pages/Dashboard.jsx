import { useState, useEffect } from 'react';
import { reportAPI, membershipAPI } from '../services/api';
import { Users, Calendar, CreditCard, Activity, TrendingUp, Search, RefreshCw, AlertCircle, Clock, UserCheck, Trash2 } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{
            padding: '12px',
            background: `${color}15`,
            color: color,
            borderRadius: '12px'
        }}>
            <Icon size={24} />
        </div>
        <div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500' }}>{title}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ fontSize: '24px', fontWeight: '700' }}>{value}</div>
                {trend && (
                    <div style={{ fontSize: '12px', color: '#10b981', display: 'flex', alignItems: 'center' }}>
                        <TrendingUp size={14} /> {trend}
                    </div>
                )}
            </div>
        </div>
    </div>
);

const MembershipTable = ({ title, data, type, onRenew, onDelete, searchTerm, onSearchChange }) => {
    const isExpired = type === 'expired';
    const isExpiring = type === 'expiring';

    const filteredData = (data || []).filter(m =>
        (m.user_name || '').toLowerCase().includes((searchTerm || '').toLowerCase()) ||
        (m.plan_name || '').toLowerCase().includes((searchTerm || '').toLowerCase())
    );

    return (
        <div className="card" style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', color: isExpired ? '#ef4444' : 'inherit' }}>{title}</h3>
                    <span style={{
                        fontSize: '11px',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        background: isExpired ? '#fee2e2' : (isExpiring ? '#fef3c7' : '#dcfce7'),
                        color: isExpired ? '#b91c1c' : (isExpiring ? '#92400e' : '#166534'),
                        fontWeight: '700'
                    }}>
                        {filteredData.length}
                    </span>
                </div>
                <div style={{ position: 'relative' }}>
                    <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search member..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        style={{ padding: '6px 12px 6px 30px', borderRadius: '6px', border: '1px solid var(--border)', fontSize: '13px' }}
                    />
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '10px 8px', color: 'var(--text-muted)', fontSize: '12px' }}>MEMBER</th>
                            <th style={{ padding: '10px 8px', color: 'var(--text-muted)', fontSize: '12px' }}>PLAN</th>
                            <th style={{ padding: '10px 8px', color: 'var(--text-muted)', fontSize: '12px' }}>EXPIRY</th>
                            <th style={{ padding: '10px 8px', color: 'var(--text-muted)', fontSize: '12px', textAlign: 'right' }}>ACTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map((m) => (
                            <tr key={m.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '12px 8px' }}>
                                    <div style={{ fontWeight: '600', color: isExpired ? '#ef4444' : 'inherit' }}>{m.user_name}</div>
                                    <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>{m.user_role}</div>
                                </td>
                                <td style={{ padding: '12px 8px', fontSize: '13px' }}>{m.plan_name}</td>
                                <td style={{ padding: '12px 8px', fontSize: '13px', color: isExpired ? '#ef4444' : 'inherit' }}>{m.expiry_date}</td>
                                <td style={{ padding: '12px 8px', textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                                    {(isExpired || isExpiring) && (
                                        <button
                                            onClick={() => onRenew(m.id)}
                                            className="btn-primary"
                                            style={{ padding: '4px 10px', fontSize: '11px', background: isExpired ? '#ef4444' : 'var(--primary)' }}
                                        >
                                            Renew
                                        </button>
                                    )}
                                    {type === 'new' && <span style={{ color: '#10b981' }}><UserCheck size={18} /></span>}

                                    <button
                                        onClick={() => onDelete(m.id)}
                                        style={{ color: '#94a3b8', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
                                        title="Delete Membership"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredData.length === 0 && (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: '13px' }}>No records found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const DashboardPage = () => {
    const [stats, setStats] = useState({
        totalCustomers: 0,
        todayAppointments: 0,
        monthlyRevenue: 0,
        activeMemberships: 0,
        newMemberships: [],
        expiringSoon: [],
        expiredMemberships: []
    });

    const [searches, setSearches] = useState({
        new: '',
        expiring: '',
        expired: ''
    });

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setRefreshing(true);
        try {
            const { data } = await reportAPI.getDashboardSummary();
            setStats(data || {});
        } catch (err) {
            console.error('Error fetching dashboard summary', err);
        } finally {
            setLoading(false);
            setTimeout(() => setRefreshing(false), 600);
        }
    };

    const handleRenew = async (id) => {
        try {
            await membershipAPI.renewMembership(id);
            alert('Membership renewed successfully! It will now be available in the active list.');
            fetchDashboardData();
        } catch (err) {
            alert('Error renewing membership.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this membership record? This cannot be undone.')) return;
        try {
            await membershipAPI.deleteMembership(id);
            // alert('Membership deleted.');
            fetchDashboardData();
        } catch (err) {
            alert('Error deleting membership');
        }
    };

    const handleActivate = async (id) => {
        if (!window.confirm('Activate this membership?')) return;
        try {
            await membershipAPI.activateMembership(id);
            alert('Membership activated successfully!');
            fetchDashboardData();
        } catch (err) {
            alert('Error activating membership.');
        }
    };

    if (loading) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', color: 'var(--text-muted)' }}>
            <RefreshCw className="animate-spin" size={48} style={{ marginBottom: '16px' }} />
            <p>Gathering analytics...</p>
        </div>
    );

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Admin Console</h1>
                    <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Membership tracking and request management.</p>
                </div>
                <button
                    disabled={refreshing}
                    onClick={fetchDashboardData}
                    className="btn-secondary"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 16px',
                        opacity: refreshing ? 0.7 : 1,
                        cursor: refreshing ? 'not-allowed' : 'pointer'
                    }}
                >
                    <RefreshCw size={18} className={refreshing ? 'animate-spin' : ''} />
                    {refreshing ? 'Refreshing...' : 'Refresh Data'}
                </button>
            </div>

            <div className="grid" style={{ marginBottom: '32px' }}>
                <StatCard title="Total Customers" value={stats?.totalCustomers || 0} icon={Users} color="#2563eb" trend="+12%" />
                <StatCard title="Active Members" value={stats?.activeMemberships || 0} icon={Activity} color="#10b981" trend="+5%" />
                <StatCard title="Today's Appointments" value={stats?.todayAppointments || 0} icon={Calendar} color="#f59e0b" />
                <StatCard title="Monthly Revenue" value={`₹${stats?.monthlyRevenue || 0}`} icon={CreditCard} color="#8b5cf6" trend="+18%" />
            </div>

            {/* Pending Approvals Section - HIGHLIGHTED */}
            {stats?.pendingMemberships?.length > 0 && (
                <div className="card" style={{ marginBottom: '32px', border: '2px dashed var(--primary)', background: 'rgba(37, 99, 235, 0.02)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Clock color="var(--primary)" />
                        <h2 style={{ fontSize: '20px', fontWeight: '800' }}>Pending Activation Requests</h2>
                        <span style={{ padding: '2px 8px', borderRadius: '12px', background: 'var(--primary)', color: 'white', fontSize: '12px' }}>
                            {stats.pendingMemberships.length} New
                        </span>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                                    <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '12px' }}>CUSTOMER</th>
                                    <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '12px' }}>PLAN</th>
                                    <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '12px' }}>PAYMENT</th>
                                    <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '12px', textAlign: 'right' }}>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.pendingMemberships.map((m) => (
                                    <tr key={m.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '16px 8px' }}>
                                            <div style={{ fontWeight: '700' }}>{m.user_name}</div>
                                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>ID: {m.id}</div>
                                        </td>
                                        <td style={{ padding: '16px 8px' }}>
                                            <div style={{ fontWeight: '600' }}>{m.plan_name}</div>
                                            <div style={{ fontSize: '11px', color: 'var(--primary)' }}>₹{m.amount || 'Pending'}</div>
                                        </td>
                                        <td style={{ padding: '16px 8px' }}>
                                            <span style={{
                                                fontSize: '11px', padding: '2px 6px', borderRadius: '4px',
                                                background: m.payment_mode === 'QR' ? '#dcfce7' : '#f1f5f9',
                                                color: m.payment_mode === 'QR' ? '#166534' : '#475569',
                                                fontWeight: '700'
                                            }}>
                                                {m.payment_mode || 'Cash'}
                                            </span>
                                            {m.payment_screenshot && (
                                                <div style={{ fontSize: '10px', color: 'var(--primary)', marginTop: '4px', cursor: 'pointer' }}>View Screenshot</div>
                                            )}
                                        </td>
                                        <td style={{ padding: '16px 8px', textAlign: 'right' }}>
                                            <button
                                                onClick={() => handleActivate(m.id)}
                                                style={{ background: '#10b981', color: 'white', padding: '6px 16px', fontSize: '12px', fontWeight: '700', marginRight: '8px' }}
                                            >
                                                Activate Member
                                            </button>
                                            <button
                                                onClick={() => handleDelete(m.id)}
                                                style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                                                title="Delete Request"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', alignItems: 'start' }}>
                {/* Expired Memberships - RED ALERT */}
                <MembershipTable
                    title="Expired Memberships"
                    data={stats?.expiredMemberships}
                    type="expired"
                    onRenew={handleRenew}
                    onDelete={handleDelete}
                    searchTerm={searches.expired}
                    onSearchChange={(val) => setSearches({ ...searches, expired: val })}
                />

                {/* Expiring Soon - YELLOW WARNING */}
                <MembershipTable
                    title="Expiring Soon"
                    data={stats?.expiringSoon}
                    type="expiring"
                    onRenew={handleRenew}
                    onDelete={handleDelete}
                    searchTerm={searches.expiring}
                    onSearchChange={(val) => setSearches({ ...searches, expiring: val })}
                />

                {/* New Members - GREEN SUCCESS */}
                <MembershipTable
                    title="New Memberships"
                    data={stats?.newMemberships}
                    type="new"
                    onDelete={handleDelete}
                    searchTerm={searches.new}
                    onSearchChange={(val) => setSearches({ ...searches, new: val })}
                />
            </div>

            <div className="card" style={{ marginTop: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#64748b' }}>
                    <AlertCircle size={20} />
                    <p style={{ fontSize: '14px' }}>
                        <strong>System Logic:</strong> Expired memberships are shown in <span style={{ color: '#ef4444', fontWeight: '700' }}>RED</span>.
                        Expiring soon refers to plans ending within 5 days.
                        Click <strong>Renew</strong> to extend based on original plan duration.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
