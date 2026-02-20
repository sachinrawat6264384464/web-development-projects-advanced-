import { useState, useEffect } from 'react';
import { appointmentAPI } from '../services/api';
import { Calendar, Plus, Clock, User, CheckCircle, XCircle, Loader2, Search, Trash2, MessageCircle } from 'lucide-react';

const AppointmentsPage = ({ user }) => {
    // ... existing state ...
    const [appointments, setAppointments] = useState([]);
    const [filteredAppointments, setFilteredAppointments] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [newAppt, setNewAppt] = useState({
        service_name: '',
        appointment_date: new Date().toISOString().split('T')[0],
        time_slot: '09:00 AM',
        staff: null
    });

    useEffect(() => {
        fetchAppointments();
    }, []);

    useEffect(() => {
        const filtered = (appointments || []).filter(appt =>
            (appt.customer_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (appt.service_name || '').toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredAppointments(filtered);
    }, [searchTerm, appointments]);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const { data } = await appointmentAPI.getAppointments();
            setAppointments(data || []);
            setFilteredAppointments(data || []);
        } catch (err) {
            console.error('Error fetching appointments:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleBook = async (e) => {
        e.preventDefault();
        try {
            await appointmentAPI.bookAppointment(newAppt);
            setShowModal(false);
            fetchAppointments();
        } catch (err) {
            alert(err.response?.data?.error || 'Booking failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this appointment permanently?')) return;
        try {
            await appointmentAPI.deleteAppointment(id);
            fetchAppointments();
        } catch (err) {
            alert('Error deleting appointment');
        }
    };

    const updateStatus = async (appointment, status) => {
        try {
            await appointmentAPI.updateStatus(appointment.id, status);

            if (status === 'confirmed' && appointment.guest_phone) {
                const message = `Hello ${appointment.guest_name || 'Customer'}, your appointment for ${appointment.service_name} on ${appointment.appointment_date} at ${appointment.time_slot} has been confirmed. - SalonGym`;
                // Use SMS protocol for offline messaging
                window.open(`sms:${appointment.guest_phone}?body=${encodeURIComponent(message)}`, '_self');
            }

            fetchAppointments();
        } catch (err) {
            alert('Error updating status');
        }
    };

    if (loading) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', color: 'var(--text-muted)' }}>
            <Loader2 className="animate-spin" size={48} style={{ marginBottom: '16px' }} />
            <p>Loading Appointments...</p>
        </div>
    );

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Daily Schedule</h1>
                    <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Manage and track service appointments.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Find appointment..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ padding: '8px 12px 8px 32px', borderRadius: '6px', border: '1px solid var(--border)', fontSize: '14px', width: '220px' }}
                        />
                    </div>
                    <button className="btn-primary" onClick={() => setShowModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Plus size={18} /> Book Appointment
                    </button>
                </div>
            </div>

            <div className="grid">
                {filteredAppointments.map((appt) => (
                    <div key={appt.id} className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                            <div style={{
                                padding: '6px 12px',
                                borderRadius: '20px',
                                fontSize: '11px',
                                fontWeight: '700',
                                textTransform: 'uppercase',
                                background: appt.status === 'confirmed' ? '#dcfce7' : appt.status === 'completed' ? '#f1f5f9' : '#fef9c3',
                                color: appt.status === 'confirmed' ? '#166534' : appt.status === 'completed' ? '#475569' : '#854d0e'
                            }}>
                                {appt.status}
                            </div>
                            <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <Clock size={14} /> {appt.time_slot}
                            </div>
                        </div>

                        <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>{appt.service_name}</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <User size={16} /> Customer: {appt.customer_name || 'Generic User'}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Calendar size={16} /> {appt.appointment_date}
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '8px' }}>
                            {appt.status === 'pending' && (
                                <>
                                    <button
                                        onClick={() => updateStatus(appt, 'confirmed')}
                                        className="btn-primary"
                                        style={{ flex: 1, fontSize: '13px', padding: '6px', background: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                                    >
                                        <MessageCircle size={14} /> Confirm & SMS
                                    </button>
                                    <button
                                        onClick={() => updateStatus(appt, 'cancelled')}
                                        style={{ flex: 1, background: '#fee2e2', color: '#b91c1c', fontSize: '13px', padding: '6px', border: 'none', borderRadius: '6px' }}
                                    >
                                        Cancel
                                    </button>
                                </>
                            )}
                            {appt.status === 'confirmed' && (
                                <button
                                    onClick={() => updateStatus(appt, 'completed')}
                                    style={{ width: '100%', background: '#f1f5f9', color: 'var(--text-main)', fontSize: '13px', padding: '6px', border: '1px solid var(--border)' }}
                                >
                                    Mark Completed
                                </button>
                            )}
                            <button
                                onClick={() => handleDelete(appt.id)}
                                style={{ padding: '6px', background: 'none', color: '#94a3b8', border: '1px solid var(--border)', borderRadius: '6px', cursor: 'pointer' }}
                                title="Delete Permanently"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
                {filteredAppointments.length === 0 && (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: 'var(--text-muted)', background: 'var(--surface)', borderRadius: '12px', border: '1px dashed var(--border)' }}>
                        <Calendar size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
                        <p>{searchTerm ? 'No matching appointments found.' : 'No appointments scheduled yet.'}</p>
                    </div>
                )}
            </div>

            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div className="card" style={{ width: '400px' }}>
                        <h2 style={{ marginBottom: '20px' }}>Book Appointment</h2>
                        <form onSubmit={handleBook} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Service</label>
                                <select required value={newAppt.service_name} onChange={e => setNewAppt({ ...newAppt, service_name: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }}>
                                    <option value="">Select Service</option>
                                    <option>Haircut</option>
                                    <option>Spa Session</option>
                                    <option>Gym Training</option>
                                    <option>Massage</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Date</label>
                                <input type="date" required value={newAppt.appointment_date} onChange={e => setNewAppt({ ...newAppt, appointment_date: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Time Slot</label>
                                <select required value={newAppt.time_slot} onChange={e => setNewAppt({ ...newAppt, time_slot: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }}>
                                    <option>09:00 AM</option>
                                    <option>10:00 AM</option>
                                    <option>11:00 AM</option>
                                    <option>12:00 PM</option>
                                    <option>02:00 PM</option>
                                    <option>03:00 PM</option>
                                    <option>04:00 PM</option>
                                    <option>05:00 PM</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, background: 'none', border: '1px solid var(--border)' }}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Confirm Booking</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AppointmentsPage;
