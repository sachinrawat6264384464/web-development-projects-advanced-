import { useState, useEffect } from 'react';
import { paymentAPI } from '../services/api';
import { CreditCard, IndianRupee, Download, ExternalLink, Calendar, Search, TrendingUp, Loader2 } from 'lucide-react';

const PaymentsPage = ({ user }) => {
    const [payments, setPayments] = useState([]);
    const [filteredPayments, setFilteredPayments] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showInvoice, setShowInvoice] = useState(null);
    const [newPayment, setNewPayment] = useState({ user_id: '', amount: '', payment_mode: 'Cash' });

    useEffect(() => {
        fetchPayments();
    }, []);

    useEffect(() => {
        const filtered = (payments || []).filter(p =>
            (p.invoice_number || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (p.user_name || '').toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredPayments(filtered);
    }, [searchTerm, payments]);

    const fetchPayments = async () => {
        setLoading(true);
        try {
            console.log('Fetching payments...');
            const { data } = await paymentAPI.getPayments();
            console.log('Payments received:', data);
            const sortedData = (data || []).sort((a, b) => new Date(b.payment_date) - new Date(a.payment_date));
            setPayments(sortedData);
            setFilteredPayments(sortedData);
        } catch (err) {
            console.error('Error fetching payments:', err);
        } finally {
            setLoading(false);
        }
    };

    const handlePrint = () => {
        const printContent = document.getElementById('invoice-to-print').innerHTML;
        const originalContent = document.body.innerHTML;
        document.body.innerHTML = printContent;
        window.print();
        document.body.innerHTML = originalContent;
        window.location.reload();
    };

    const handleRecord = async (e) => {
        e.preventDefault();
        try {
            await paymentAPI.recordPayment(newPayment);
            setShowModal(false);
            fetchPayments();
        } catch (err) {
            console.error('Error recording payment:', err);
            alert('Error recording payment');
        }
    };

    if (loading) return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', color: 'var(--text-muted)' }}>
            <Loader2 className="animate-spin" size={48} style={{ marginBottom: '16px' }} />
            <p>Loading Payments...</p>
        </div>
    );

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Payment Tracking</h1>
                    <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Monitor revenue and manage customer invoices.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={fetchPayments} style={{ background: 'none', border: 'none', color: 'var(--primary)', textDecoration: 'underline', fontSize: '14px' }}>Refresh</button>
                    <button
                        onClick={() => {
                            const csvContent = "data:text/csv;charset=utf-8,"
                                + "Invoice,Customer,Amount,Mode,Date\n"
                                + payments.map(p => `${p.invoice_number},${p.user_name},${p.amount},${p.payment_mode},${p.payment_date}`).join("\n");
                            const encodedUri = encodeURI(csvContent);
                            const link = document.createElement("a");
                            link.setAttribute("href", encodedUri);
                            link.setAttribute("download", "payments_report.csv");
                            document.body.appendChild(link);
                            link.click();
                        }}
                        className="btn-secondary"
                        style={{ background: 'white', border: '1px solid var(--border)', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px' }}
                    >
                        <Download size={18} /> Export CSV
                    </button>
                    <button className="btn-primary" onClick={() => setShowModal(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <IndianRupee size={18} /> Record Payment
                    </button>
                </div>
            </div>

            <div className="grid" style={{ marginBottom: '32px' }}>
                <div className="card" style={{ background: 'var(--primary)', color: 'white' }}>
                    <div style={{ fontSize: '14px', opacity: 0.8, marginBottom: '8px' }}>Total Revenue</div>
                    <div style={{ fontSize: '32px', fontWeight: '800' }}>₹{payments.reduce((acc, curr) => acc + Number(curr.amount || 0), 0).toLocaleString()}</div>
                    <div style={{ fontSize: '12px', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <TrendingUp size={14} /> Global System Tracking
                    </div>
                </div>
            </div>

            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Transaction History</h3>
                    <div style={{ position: 'relative' }}>
                        <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search invoices..."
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
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>INVOICE</th>
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>CUSTOMER</th>
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>AMOUNT</th>
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>MODE</th>
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>DATE</th>
                                <th style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px', textAlign: 'right' }}>ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(filteredPayments || []).map((p) => (
                                <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '12px 8px', fontWeight: '600', color: 'var(--primary)', fontSize: '13px' }}>{p.invoice_number}</td>
                                    <td style={{ padding: '12px 8px' }}>{p.user_name}</td>
                                    <td style={{ padding: '12px 8px', fontWeight: '700' }}>₹{p.amount}</td>
                                    <td style={{ padding: '12px 8px' }}>
                                        <span style={{ padding: '2px 6px', background: '#f1f5f9', borderRadius: '4px', fontSize: '11px' }}>{p.payment_mode}</span>
                                    </td>
                                    <td style={{ padding: '12px 8px', color: 'var(--text-muted)', fontSize: '13px' }}>{new Date(p.payment_date).toLocaleDateString()}</td>
                                    <td style={{ padding: '12px 8px', textAlign: 'right' }}>
                                        <button
                                            onClick={() => setShowInvoice(p)}
                                            style={{ padding: '6px', background: 'none', color: 'var(--text-muted)' }}
                                            title="View Invoice"
                                        >
                                            <ExternalLink size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredPayments.length === 0 && (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No payment records found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showInvoice && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div className="card" style={{ width: '500px', padding: '40px' }} id="invoice-to-print">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
                            <div>
                                <h1 style={{ color: 'var(--primary)', fontWeight: '800' }}>SalonGym</h1>
                                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Business Automation System</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <h2 style={{ fontSize: '20px', fontWeight: '700' }}>INVOICE</h2>
                                <p style={{ fontSize: '14px', color: 'var(--primary)', fontWeight: '600' }}>#{showInvoice.invoice_number}</p>
                            </div>
                        </div>

                        <div style={{ marginBottom: '40px' }}>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>BILLED TO:</div>
                            <div style={{ fontWeight: '700', fontSize: '18px' }}>{showInvoice.user_name}</div>
                            <div style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Date: {new Date(showInvoice.payment_date).toLocaleDateString()}</div>
                        </div>

                        <div style={{ borderBottom: '2px solid var(--border)', paddingBottom: '12px', marginBottom: '12px', display: 'grid', gridTemplateColumns: '3fr 1fr', fontWeight: '700', fontSize: '14px' }}>
                            <div>DESCRIPTION</div>
                            <div style={{ textAlign: 'right' }}>AMOUNT</div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', fontSize: '15px', marginBottom: '40px' }}>
                            <div>Professional Service / Membership Fee</div>
                            <div style={{ textAlign: 'right', fontWeight: '600' }}>₹{showInvoice.amount}</div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Total Amount Paid</div>
                                <div style={{ fontSize: '24px', fontWeight: '800', color: 'var(--primary)' }}>₹{showInvoice.amount}</div>
                                <div style={{ fontSize: '12px', color: '#10b981', fontWeight: '600', marginTop: '4px' }}>Payment Mode: {showInvoice.payment_mode}</div>
                            </div>
                        </div>

                        <div style={{ marginTop: '60px', borderTop: '1px solid var(--border)', paddingTop: '20px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
                            Thank you for choosing SalonGym services!
                        </div>

                        <div className="no-print" style={{ display: 'flex', gap: '12px', marginTop: '40px' }}>
                            <button onClick={() => setShowInvoice(null)} style={{ flex: 1, background: 'none', border: '1px solid var(--border)' }}>Close</button>
                            <button onClick={handlePrint} className="btn-primary" style={{ flex: 1 }}>Print/Save PDF</button>
                        </div>
                    </div>
                </div>
            )}

            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div className="card" style={{ width: '400px' }}>
                        <h2 style={{ marginBottom: '20px' }}>Record Payment</h2>
                        <form onSubmit={handleRecord} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Customer ID</label>
                                <input type="number" required value={newPayment.user_id} onChange={e => setNewPayment({ ...newPayment, user_id: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }} placeholder="Enter User ID" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Amount (₹)</label>
                                <input type="number" required value={newPayment.amount} onChange={e => setNewPayment({ ...newPayment, amount: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }} placeholder="Amount in INR" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px' }}>Mode</label>
                                <select value={newPayment.payment_mode} onChange={e => setNewPayment({ ...newPayment, payment_mode: e.target.value })} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--border)' }}>
                                    <option>Cash</option>
                                    <option>UPI</option>
                                    <option>Card</option>
                                    <option>Bank Transfer</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, background: 'none', border: '1px solid var(--border)' }}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Record Payment</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PaymentsPage;
