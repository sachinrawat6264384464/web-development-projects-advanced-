import React, { useState, useEffect, useRef } from 'react';
import api from '../api';
import { ArrowUpCircle, ArrowDownCircle, Printer, Calendar, Tag, CreditCard } from 'lucide-react';

const Transactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [products, setProducts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        product: '', transaction_type: 'IN', quantity: 1, unit_price: '', total_price: 0
    });
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const invoiceRef = useRef();

    useEffect(() => {
        fetchTransactions();
        fetchProducts();
    }, []);

    useEffect(() => {
        const price = parseFloat(formData.unit_price) || 0;
        const qty = parseInt(formData.quantity) || 0;
        setFormData(prev => ({ ...prev, total_price: (price * qty).toFixed(2) }));
    }, [formData.unit_price, formData.quantity]);

    const fetchTransactions = async () => {
        const res = await api.get('transactions/');
        setTransactions(res.data);
    };

    const fetchProducts = async () => {
        const res = await api.get('products/');
        setProducts(res.data);
    };

    const handleProductChange = (id) => {
        const product = products.find(p => p.id === parseInt(id));
        if (product) {
            setFormData({
                ...formData,
                product: id,
                unit_price: formData.transaction_type === 'IN' ? product.purchase_price : product.selling_price
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('transactions/', formData);
            setShowModal(false);
            fetchTransactions();
        } catch (err) {
            alert(err.response?.data?.error || 'Transaction failed');
        }
    };

    const handlePrint = (tx) => {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
      <html>
        <head><title>Invoice #${tx.id}</title></head>
        <body style="font-family: sans-serif; padding: 40px;">
          <div style="border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 20px;">
            <h2>INVOICE</h2>
            <p><strong>Date:</strong> ${new Date(tx.timestamp).toLocaleString()}</p>
          </div>
          <table style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #eee;">
                <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Description</th>
                <th style="padding: 10px; border: 1px solid #ddd; text-align: right;">Qty</th>
                <th style="padding: 10px; border: 1px solid #ddd; text-align: right;">Unit Price</th>
                <th style="padding: 10px; border: 1px solid #ddd; text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="padding: 10px; border: 1px solid #ddd;">${tx.product_name} (${tx.transaction_type})</td>
                <td style="padding: 10px; border: 1px solid #ddd; text-align: right;">${tx.quantity}</td>
                <td style="padding: 10px; border: 1px solid #ddd; text-align: right;">$${tx.unit_price}</td>
                <td style="padding: 10px; border: 1px solid #ddd; text-align: right;">$${tx.total_price}</td>
              </tr>
            </tbody>
          </table>
          <div style="margin-top: 30px; text-align: right;">
            <h3>Total: $${tx.total_price}</h3>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
        printWindow.document.close();
    };

    return (
        <div style={{ marginLeft: '300px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Transactions</h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="btn-primary" onClick={() => { setFormData({ ...formData, transaction_type: 'IN' }); setShowModal(true); }}>
                        <ArrowUpCircle size={18} /> Stock In
                    </button>
                    <button className="btn-primary" style={{ background: 'var(--accent)' }} onClick={() => { setFormData({ ...formData, transaction_type: 'OUT' }); setShowModal(true); }}>
                        <ArrowDownCircle size={18} /> Stock Out
                    </button>
                </div>
            </div>

            <div className="glass" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)' }}>
                            <th style={{ padding: '15px 20px' }}>Date</th>
                            <th style={{ padding: '15px 20px' }}>Product</th>
                            <th style={{ padding: '15px 20px' }}>Type</th>
                            <th style={{ padding: '15px 20px' }}>Qty</th>
                            <th style={{ padding: '15px 20px' }}>Total</th>
                            <th style={{ padding: '15px 20px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map(tx => (
                            <tr key={tx.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                <td style={{ padding: '15px 20px', fontSize: '14px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Calendar size={14} color="var(--text-muted)" />
                                        {new Date(tx.timestamp).toLocaleDateString()}
                                    </div>
                                </td>
                                <td style={{ padding: '15px 20px', fontWeight: '500' }}>{tx.product_name}</td>
                                <td style={{ padding: '15px 20px' }}>
                                    <span style={{
                                        padding: '4px 10px',
                                        borderRadius: '20px',
                                        fontSize: '11px',
                                        fontWeight: '700',
                                        background: tx.transaction_type === 'IN' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)',
                                        color: tx.transaction_type === 'IN' ? 'var(--success)' : 'var(--accent)'
                                    }}>
                                        {tx.transaction_type}
                                    </span>
                                </td>
                                <td style={{ padding: '15px 20px' }}>{tx.quantity}</td>
                                <td style={{ padding: '15px 20px', fontWeight: '600' }}>${tx.total_price}</td>
                                <td style={{ padding: '15px 20px' }}>
                                    <button onClick={() => handlePrint(tx)} style={{ background: 'transparent', color: 'var(--text-muted)' }}>
                                        <Printer size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                    <div className="glass" style={{ width: '450px', padding: '30px' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {formData.transaction_type === 'IN' ? <ArrowUpCircle color="var(--success)" /> : <ArrowDownCircle color="var(--accent)" />}
                            Stock {formData.transaction_type === 'IN' ? 'In' : 'Out'}
                        </h3>
                        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
                            <div style={{ marginBottom: '15px' }}>
                                <label>Product</label>
                                <select className="input-field" value={formData.product} onChange={e => handleProductChange(e.target.value)} required>
                                    <option value="">Select Product</option>
                                    {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity})</option>)}
                                </select>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                                <div>
                                    <label>Quantity</label>
                                    <input type="number" className="input-field" min="1" value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: e.target.value })} required />
                                </div>
                                <div>
                                    <label>Unit Price</label>
                                    <input type="number" step="0.01" className="input-field" value={formData.unit_price} onChange={e => setFormData({ ...formData, unit_price: e.target.value })} required />
                                </div>
                            </div>
                            <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginBottom: '25px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Total Amount</span>
                                    <span style={{ fontSize: '20px', fontWeight: '700' }}>${formData.total_price}</span>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                                <button type="button" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--glass-border)' }} onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ background: formData.transaction_type === 'IN' ? 'var(--success)' : 'var(--accent)' }}>
                                    Confirm {formData.transaction_type}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Transactions;
