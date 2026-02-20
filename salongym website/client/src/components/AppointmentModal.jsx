import { useState, useEffect } from 'react';
import { appointmentAPI } from '../services/api';
import { X, Calendar, Clock, User, Phone, CheckCircle, Loader2, Sparkles } from 'lucide-react';

const AppointmentModal = ({ onClose }) => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [slots, setSlots] = useState([]);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: 'Gym Tour',
        date: new Date().toISOString().split('T')[0],
        time: ''
    });

    useEffect(() => {
        const fetchSlots = async () => {
            try {
                const res = await appointmentAPI.getSlots();
                setSlots(res.data);
            } catch (err) {
                console.error('Failed to load slots');
            }
        };
        fetchSlots();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await appointmentAPI.bookPublic(formData);
            setStep(2);
        } catch (err) {
            alert('Failed to book appointment.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(15, 23, 42, 0.8)', padding: '20px'
        }}>
            <div className="card" style={{ maxWidth: '500px', width: '100%', padding: '32px', position: 'relative' }}>
                <button onClick={onClose} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', color: 'var(--text-muted)' }}>
                    <X size={24} />
                </button>

                {step === 1 ? (
                    <form onSubmit={handleSubmit}>
                        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                            <div style={{
                                width: '50px', height: '50px', background: 'var(--primary)', color: 'white',
                                borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px'
                            }}>
                                <Calendar size={24} />
                            </div>
                            <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Book Appointment</h2>
                            <p style={{ color: 'var(--text-muted)' }}>Schedule a visit or service with us.</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Your Name</label>
                                <div style={{ position: 'relative' }}>
                                    <User size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8' }} />
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Enter your name"
                                        style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '8px', border: '1px solid var(--border)' }}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Phone Number</label>
                                <div style={{ position: 'relative' }}>
                                    <Phone size={16} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8' }} />
                                    <input
                                        required
                                        type="text"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder="Enter phone number"
                                        style={{ width: '100%', padding: '10px 10px 10px 40px', borderRadius: '8px', border: '1px solid var(--border)' }}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div>
                                    <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Date</label>
                                    <input
                                        required
                                        type="date"
                                        value={formData.date}
                                        min={new Date().toISOString().split('T')[0]}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Service</label>
                                    <select
                                        value={formData.service}
                                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                        style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}
                                    >
                                        <option>Gym Tour</option>
                                        <option>Personal Training</option>
                                        <option>Spa Treatment</option>
                                        <option>Hair Styling</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label style={{ fontSize: '14px', fontWeight: '600', display: 'block', marginBottom: '8px' }}>Available Slots</label>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                                    {slots.map((slot) => (
                                        <button
                                            type="button"
                                            key={slot}
                                            onClick={() => setFormData({ ...formData, time: slot })}
                                            style={{
                                                padding: '8px', fontSize: '12px', borderRadius: '6px',
                                                border: formData.time === slot ? '2px solid var(--primary)' : '1px solid var(--border)',
                                                background: formData.time === slot ? 'rgba(37, 99, 235, 0.1)' : 'white',
                                                color: formData.time === slot ? 'var(--primary)' : 'var(--text-main)',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                                {!formData.time && <p style={{ fontSize: '12px', color: '#ef4444', marginTop: '4px' }}>Please select a time slot.</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={loading || !formData.time}
                                style={{
                                    padding: '14px', background: 'var(--primary)', color: 'white', fontWeight: '700', borderRadius: '8px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '8px'
                                }}
                            >
                                {loading ? <Loader2 className="animate-spin" size={20} /> : 'Confirm Booking'}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center', padding: '20px 0' }}>
                        <div style={{
                            width: '80px', height: '80px', background: '#dcfce7', color: '#16a34a',
                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px'
                        }}>
                            <CheckCircle size={40} />
                        </div>
                        <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>Appointment Booked! Wait for confirmation</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
                            We have received your request for <strong>{formData.service}</strong> on <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.
                            We will send you a confirmation message with the details of your appointment. </p>
                        <button
                            onClick={onClose}
                            style={{ padding: '12px 32px', background: 'var(--text-main)', color: 'white', fontWeight: '600', borderRadius: '8px' }}
                        >
                            Close
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AppointmentModal;
