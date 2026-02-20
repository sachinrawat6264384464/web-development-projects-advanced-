import { useState } from 'react';
import { membershipAPI } from '../services/api';
import { X, Smartphone, Wallet, Upload, CheckCircle, Download, User, MapPin, Phone, Award, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const RegistrationModal = ({ plan, onClose }) => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        payment_mode: 'Cash',
        payment_screenshot: null
    });
    const [receiptData, setReceiptData] = useState(null);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, payment_screenshot: e.target.files[0] });
    };

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('phone', formData.phone);
            data.append('address', formData.address);
            data.append('plan_id', plan.id);
            data.append('payment_mode', formData.payment_mode);
            if (formData.payment_screenshot) {
                data.append('payment_screenshot', formData.payment_screenshot);
            }

            const res = await membershipAPI.registerPublic(data);
            setReceiptData(res.data);
            setStep(3);
        } catch (err) {
            alert('Error submitting registration. Please try again.');
        } finally {
            setLoading(false);
        }
    };


    const downloadReceipt = async () => {
        const input = document.getElementById('receipt-content');
        if (!input) return;

        try {
            const canvas = await html2canvas(input, { scale: 2 });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`receipt-${receiptData.id}.pdf`);
        } catch (err) {
            console.error('Error generating PDF:', err);
            alert('Could not generate receipt PDF.');
        }
    };

    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(15, 23, 42, 0.8)', padding: '20px'
        }}>
            <div className="card" style={{ maxWidth: '600px', width: '100%', padding: '40px', position: 'relative' }}>
                <button onClick={onClose} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', color: 'var(--text-muted)' }}>
                    <X size={24} />
                </button>

                {step === 1 && (
                    <div>
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Confirm Your Plan: {plan.name}</h2>
                            <p style={{ color: 'var(--text-muted)' }}>Fill in your details to start the registration.</p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Full Name</label>
                                <input name="name" type="text" onChange={handleInputChange} style={{ width: '100%', padding: '12px', border: '1px solid var(--border)', borderRadius: '8px' }} placeholder="John Doe" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Phone Number</label>
                                <input name="phone" type="text" onChange={handleInputChange} style={{ width: '100%', padding: '12px', border: '1px solid var(--border)', borderRadius: '8px' }} placeholder="+91 00000 00000" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>Address</label>
                                <textarea name="address" rows="3" onChange={handleInputChange} style={{ width: '100%', padding: '12px', border: '1px solid var(--border)', borderRadius: '8px' }} placeholder="Your full address"></textarea>
                            </div>
                            <button
                                onClick={() => setStep(2)}
                                style={{ width: '100%', padding: '16px', background: 'var(--primary)', color: 'white', fontWeight: '700', marginTop: '12px' }}
                            >
                                Next: Payment Options
                            </button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Choose Payment Mode</h2>
                            <p style={{ color: 'var(--text-muted)' }}>Select how you'd like to pay for your membership.</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                            <button
                                onClick={() => setFormData({ ...formData, payment_mode: 'Cash' })}
                                style={{
                                    padding: '24px', borderRadius: '12px', border: formData.payment_mode === 'Cash' ? '2px solid var(--primary)' : '1px solid var(--border)',
                                    background: formData.payment_mode === 'Cash' ? 'rgba(37, 99, 235, 0.05)' : 'white'
                                }}
                            >
                                <Wallet size={32} style={{ marginBottom: '12px', color: formData.payment_mode === 'Cash' ? 'var(--primary)' : 'var(--text-muted)' }} />
                                <div style={{ fontWeight: '700' }}>Cash at Shop</div>
                            </button>
                            <button
                                onClick={() => setFormData({ ...formData, payment_mode: 'QR' })}
                                style={{
                                    padding: '24px', borderRadius: '12px', border: formData.payment_mode === 'QR' ? '2px solid var(--primary)' : '1px solid var(--border)',
                                    background: formData.payment_mode === 'QR' ? 'rgba(37, 99, 235, 0.05)' : 'white'
                                }}
                            >
                                <Smartphone size={32} style={{ marginBottom: '12px', color: formData.payment_mode === 'QR' ? 'var(--primary)' : 'var(--text-muted)' }} />
                                <div style={{ fontWeight: '700' }}>Scan QR Code</div>
                            </button>
                        </div>

                        {formData.payment_mode === 'QR' && (
                            <div style={{ textAlign: 'center', marginBottom: '32px', background: '#f8fafc', padding: '24px', borderRadius: '12px' }}>
                                <img src="/qr_code.png" alt="QR Code" style={{ width: '150px', height: '150px', marginBottom: '16px' }} />
                                <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '16px' }}>Scan and pay ₹{plan.price}. Upload screenshot below.</p>
                                <input type="file" onChange={handleFileChange} style={{ fontSize: '12px' }} />
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button onClick={() => setStep(1)} style={{ flex: 1, padding: '16px', border: '1px solid var(--border)', fontWeight: '600' }}>Back</button>
                            <button
                                onClick={handleSubmit}
                                disabled={loading}
                                style={{ flex: 2, padding: '16px', background: 'var(--primary)', color: 'white', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                            >
                                {loading ? <Loader2 className="animate-spin" size={20} /> : 'Complete Booking'}
                            </button>
                        </div>
                    </div>
                )}

                {step === 3 && receiptData && (
                    <div style={{ textAlign: 'center' }}>
                        <div style={{
                            width: '64px', height: '64px', borderRadius: '50%', background: '#dcfce7', color: '#10b981',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px'
                        }}>
                            <CheckCircle size={32} />
                        </div>
                        <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>Booking Successful!</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
                            Your request is under review. {formData.payment_mode === 'Cash' ? 'Please visit the shop to pay and activate.' : 'We will activate it after verifying your payment.'}
                        </p>

                        <div id="receipt-content" style={{ textAlign: 'left', padding: '24px', border: '1px dashed var(--border)', borderRadius: '12px', marginBottom: '32px', background: '#f8fafc' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                                <div>
                                    <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary)' }}>SalonGym Receipt</div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Date: {new Date().toLocaleDateString()}</div>
                                </div>
                                <Award size={32} color="var(--primary)" />
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>User Detail</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}><User size={14} /> {formData.name}</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={14} /> {formData.phone}</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><MapPin size={14} /> {formData.address}</div>
                            </div>

                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span>Plan Selected:</span>
                                    <strong>{plan.name}</strong>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span>Duration:</span>
                                    <strong>{plan.duration}</strong>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span>Payment Mode:</span>
                                    <strong>{formData.payment_mode}</strong>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', fontSize: '20px', fontWeight: '800' }}>
                                    <span>Total Paid:</span>
                                    <span>₹{plan.price}</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button onClick={downloadReceipt} style={{ flex: 1, padding: '16px', background: 'var(--text-main)', color: 'white', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                <Download size={20} /> Download Receipt
                            </button>
                            <button onClick={onClose} style={{ flex: 1, padding: '16px', border: '1px solid var(--border)', fontWeight: '600' }}>Close</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RegistrationModal;
