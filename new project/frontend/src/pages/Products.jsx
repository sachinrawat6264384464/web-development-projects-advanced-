import React, { useState, useEffect } from 'react';
import api from '../api';
import { Search, Plus, Edit2, Trash2, AlertTriangle } from 'lucide-react';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '', product_code: '', category: '', purchase_price: '', selling_price: '', quantity: 0, min_stock_limit: 5
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await api.get('products/');
            setProducts(res.data);
            console.log('Products loaded:', res.data.length);
        } catch (err) {
            console.error('Error fetching products:', err);
        }
    };

    const handleOpenModal = (product = null) => {
        if (product) {
            setEditProduct(product);
            setFormData(product);
        } else {
            setEditProduct(null);
            setFormData({ name: '', product_code: '', category: '', purchase_price: '', selling_price: '', quantity: 0, min_stock_limit: 5 });
        }
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editProduct) {
                await api.put(`products/${editProduct.id}/`, formData);
            } else {
                await api.post('products/', formData);
            }
            setShowModal(false);
            fetchProducts();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await api.delete(`products/${id}/`);
            fetchProducts();
        }
    };

    return (
        <div style={{ marginLeft: '300px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Products</h2>
                <button className="btn-primary" onClick={() => handleOpenModal()}>
                    <Plus size={18} /> Add Product
                </button>
            </div>

            <div className="glass" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)' }}>
                            <th style={{ padding: '15px 20px' }}>Product Info</th>
                            <th style={{ padding: '15px 20px' }}>Category</th>
                            <th style={{ padding: '15px 20px' }}>Price</th>
                            <th style={{ padding: '15px 20px' }}>Stock</th>
                            <th style={{ padding: '15px 20px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                <td style={{ padding: '15px 20px' }}>
                                    <div style={{ fontWeight: '600' }}>{p.name}</div>
                                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{p.product_code}</div>
                                </td>
                                <td style={{ padding: '15px 20px' }}>{p.category}</td>
                                <td style={{ padding: '15px 20px' }}>
                                    <div style={{ fontSize: '14px' }}>Buy: ${p.purchase_price}</div>
                                    <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--success)' }}>Sell: ${p.selling_price}</div>
                                </td>
                                <td style={{ padding: '15px 20px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{ fontSize: '18px', fontWeight: '700' }}>{p.quantity}</span>
                                        {p.quantity <= p.min_stock_limit && <AlertTriangle size={16} color="var(--accent)" />}
                                    </div>
                                </td>
                                <td style={{ padding: '15px 20px' }}>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button onClick={() => handleOpenModal(p)} style={{ background: 'transparent', color: 'var(--primary)' }}><Edit2 size={18} /></button>
                                        <button onClick={() => handleDelete(p.id)} style={{ background: 'transparent', color: 'var(--accent)' }}><Trash2 size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                    <div className="glass" style={{ width: '500px', padding: '30px' }}>
                        <h3>{editProduct ? 'Edit Product' : 'Add New Product'}</h3>
                        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label>Name</label>
                                    <input type="text" className="input-field" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                                </div>
                                <div>
                                    <label>Code</label>
                                    <input type="text" className="input-field" value={formData.product_code} onChange={e => setFormData({ ...formData, product_code: e.target.value })} required />
                                </div>
                                <div>
                                    <label>Category</label>
                                    <input type="text" className="input-field" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} required placeholder="Enter category" />
                                </div>
                                <div>
                                    <label>Purchase Price</label>
                                    <input type="number" className="input-field" value={formData.purchase_price} onChange={e => setFormData({ ...formData, purchase_price: e.target.value })} required />
                                </div>
                                <div>
                                    <label>Selling Price</label>
                                    <input type="number" className="input-field" value={formData.selling_price} onChange={e => setFormData({ ...formData, selling_price: e.target.value })} required />
                                </div>
                                <div>
                                    <label>Min Stock Limit</label>
                                    <input type="number" className="input-field" value={formData.min_stock_limit} onChange={e => setFormData({ ...formData, min_stock_limit: e.target.value })} required />
                                </div>
                            </div>
                            <div style={{ marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                                <button type="button" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--glass-border)' }} onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary">Save Product</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
