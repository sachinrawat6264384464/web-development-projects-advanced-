import { useState, useEffect } from 'react';
import { plansAPI, membershipAPI, usersAPI } from '../services/api';
import { Award, Plus, Trash2, Search, Loader2, Check, UserCircle } from 'lucide-react';

const MembershipsPage = ({ user: currentUser }) => {
    const [plans, setPlans] = useState([]);
    const [memberships, setMemberships] = useState([]);
    const [users, setUsers] = useState([]);
    const [filteredMemberships, setFilteredMemberships] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    // Modal states
    const [showPlanModal, setShowPlanModal] = useState(false);
    const [showAssignModal, setShowAssignModal] = useState(false);

    // Form states
    const [newPlan, setNewPlan] = useState({ name: '', duration: 'Monthly', price: '', description: '' });
    const [assignment, setAssignment] = useState({ user_id: '', plan_id: null, plan_name: '' });

    useEffect(() => {
        fetchData();
        fetchUsers();
    }, []);

    useEffect(() => {
        const filtered = (memberships || []).filter(m =>
            (m.user_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (m.plan_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (m.user_role || '').toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredMemberships(filtered);
    }, [searchTerm, memberships]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const plansRes = await plansAPI.getPlans();
            setPlans(plansRes.data || []);

            const memRes = await membershipAPI.getMemberships();
            setMemberships(memRes.data || []);
            setFilteredMemberships(memRes.data || []);
        } catch (err) {
            console.error('Error fetching memberships data:', err);
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const res = await usersAPI.getUsers();
            setUsers(res.data || []);
        } catch (err) {
            console.error('Error fetching users:', err);
        }
    };

    const handleCreatePlan = async (e) => {
        e.preventDefault();
        try {
            await plansAPI.createPlan(newPlan);
            setShowPlanModal(false);
            setNewPlan({ name: '', duration: 'Monthly', price: '', description: '' });
            fetchData();
        } catch (err) {
            alert('Error creating plan');
        }
    };

    const handleAssignMembership = async (e) => {
        e.preventDefault();
        try {
            await membershipAPI.createMembership({
                user_id: assignment.user_id,
                plan_id: assignment.plan_id
            });
            setShowAssignModal(false);
            setAssignment({ user_id: '', plan_id: null, plan_name: '' });
            alert('Membership assigned successfully!');
            fetchData();
        } catch (err) {
            alert(err.response?.data?.error || 'Error assigning membership.');
        }
    };

    const handleDeletePlan = async (id) => {
        if (window.confirm('Are you sure you want to delete this plan?')) {
            try {
                await plansAPI.deletePlan(id);
                fetchData();
            } catch (err) {
                alert('Error deleting plan');
            }
        }
    };

    if (loading) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', color: 'var(--text-muted)' }}>
            <Loader2 className="animate-spin" size={48} style={{ marginBottom: '16px' }} />
            <p>Loading Memberships & Plans...</p>
        </div>
    );

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Membership Management</h1>
                    <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Configure plans and track active subscriptions.</p>
                </div>
                <button className="btn-primary" onClick={() => setShowPlanModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Plus size={18} /> Create Plan
                </button>
            </div>

            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>Available Plans</h3>
                <div className="grid">
                    {plans.map((plan) => (
                        <div key={plan.id} className="card" style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ padding: '8px', background: 'var(--primary)15', color: 'var(--primary)', borderRadius: '8px', marginBottom: '16px' }}>
                                    <Award size={24} />
                                </div>
                                <button onClick={() => handleDeletePlan(plan.id)} style={{ color: '#ef4444', background: 'none', border: 'none' }}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                            <h2 style={{ fontSize: '20px', fontWeight: '700' }}>{plan.name}</h2>
                            <div style={{ fontSize: '28px', fontWeight: '800', margin: '12px 0' }}>₹{plan.price}<span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '400' }}> / {plan.duration}</span></div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px', flex: 1 }}>{plan.description}</p>
                            <button
                                className="btn-primary"
                                onClick={() => {
                                    setAssignment({ ...assignment, plan_id: plan.id, plan_name: plan.name });
                                    setShowAssignModal(true);
                                }}
                                style={{ width: '100%', background: 'none', border: '1px solid var(--primary)', color: 'var(--primary)' }}
                            >
                                Select Plan
                            </button>
                        </div>
                    ))}
                    {plans.length === 0 && (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', background: 'var(--surface)', borderRadius: '12px', border: '1px dashed var(--border)' }}>
                            <p style={{ color: 'var(--text-muted)' }}>No plans created yet.</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Active Memberships</h3>
                    <div style={{ position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search members or roles..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ padding: '8px 12px 8px 32px', borderRadius: '6px', border: '1px solid var(--border)', fontSize: '14px' }}
                        />
                    </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>ID</th>
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>MEMBER</th>
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>ROLE</th>
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>PLAN</th>
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>EXPIRY DATE</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMemberships.map((m) => (
                                <tr key={m.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '12px' }}>{m.user}</td>
                                    <td style={{ padding: '12px 8px', fontWeight: '500' }}>{m.user_name || `User #${m.user}`}</td>
                                    <td style={{ padding: '12px 8px' }}>
                                        <span style={{ fontSize: '11px', textTransform: 'uppercase', padding: '2px 6px', borderRadius: '4px', background: '#f1f5f9', color: '#475569', fontWeight: '600' }}>
                                            {m.user_role || 'user'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 8px' }}>{m.plan_name}</td>
                                    <td style={{ padding: '12px 8px' }}>{m.expiry_date}</td>
                                </tr>
                            ))}
                            {filteredMemberships.length === 0 && (
                                <tr>
                                    <td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No active memberships found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal for Creating Plan */}
            {showPlanModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div className="card" style={{ width: '400px' }}>
                        <h2 style={{ marginBottom: '20px' }}>Create New Plan</h2>
                        <form onSubmit={handleCreatePlan} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Plan Name</label>
                                <input type="text" required value={newPlan.name} onChange={e => setNewPlan({ ...newPlan, name: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Duration</label>
                                    <select value={newPlan.duration} onChange={e => setNewPlan({ ...newPlan, duration: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }}>
                                        <option>Monthly</option>
                                        <option>Quarterly</option>
                                        <option>Yearly</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Price (₹)</label>
                                    <input type="number" required value={newPlan.price} onChange={e => setNewPlan({ ...newPlan, price: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }} />
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Description</label>
                                <textarea rows="3" value={newPlan.description} onChange={e => setNewPlan({ ...newPlan, description: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }}></textarea>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                                <button type="button" onClick={() => setShowPlanModal(false)} style={{ flex: 1, background: 'none', border: '1px solid var(--border)' }}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Save Plan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal for Assigning Membership */}
            {showAssignModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div className="card" style={{ width: '400px' }}>
                        <h2 style={{ marginBottom: '8px' }}>Assign Membership</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>Plan: <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{assignment.plan_name}</span></p>

                        <form onSubmit={handleAssignMembership} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Select Customer / Staff</label>
                                <select
                                    required
                                    value={assignment.user_id}
                                    onChange={e => setAssignment({ ...assignment, user_id: e.target.value })}
                                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }}
                                >
                                    <option value="">Choose User...</option>
                                    {users.map(u => (
                                        <option key={u.id} value={u.id}>
                                            {u.name} (ID: {u.id}) - {u.role.toUpperCase()}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                                <button type="button" onClick={() => setShowAssignModal(false)} style={{ flex: 1, background: 'none', border: '1px solid var(--border)' }}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                    <Check size={18} /> Confirm Assignment
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MembershipsPage;
