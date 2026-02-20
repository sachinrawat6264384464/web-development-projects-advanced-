import React, { useState, useEffect } from 'react';
import api from '../api';
import { Search, Plus, Edit2, Trash2, AlertTriangle, Package } from 'lucide-react';

const Inventory = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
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
            console.error('Error saving product:', err);
            alert('Error saving product. Please check all fields.');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await api.delete(`products/${id}/`);
                fetchProducts();
            } catch (err) {
                console.error('Error deleting product:', err);
            }
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.product_code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const lowStockProducts = products.filter(p => p.quantity <= p.min_stock_limit);

    return (
        <div style={{ marginLeft: '300px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Inventory Management</h2>
                <button className="btn-primary" onClick={() => handleOpenModal()}>
                    <Plus size={18} /> Add Product
                </button>
            </div>

            {/* Low Stock Alert */}
            {lowStockProducts.length > 0 && (
                <div className="glass" style={{ padding: '15px', marginBottom: '20px', background: 'rgba(255, 107, 107, 0.1)', border: '1px solid var(--accent)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <AlertTriangle color="var(--accent)" size={20} />
                        <span style={{ color: 'var(--accent)', fontWeight: '600' }}>
                            {lowStockProducts.length} product(s) are low on stock!
                        </span>
                    </div>
                </div>
            )}

            {/* Search Bar */}
            <div className="glass" style={{ padding: '15px', marginBottom: '20px' }}>
                <div style={{ position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        className="input-field"
                        placeholder="Search products by name or code..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ paddingLeft: '45px' }}
                    />
                </div>
            </div>

            {/* Products Table */}
            <div className="glass" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)' }}>
                            <th style={{ padding: '15px 20px' }}>Product Info</th>
                            <th style={{ padding: '15px 20px' }}>Category</th>
                            <th style={{ padding: '15px 20px' }}>Purchase Price</th>
                            <th style={{ padding: '15px 20px' }}>Selling Price</th>
                            <th style={{ padding: '15px 20px' }}>Stock</th>
                            <th style={{ padding: '15px 20px' }}>Status</th>
                            <th style={{ padding: '15px 20px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                    <Package size={48} style={{ margin: '0 auto 15px', opacity: 0.3 }} />
                                    <div>No products found. Add your first product to get started!</div>
                                </td>
                            </tr>
                        ) : (
                            filteredProducts.map(p => (
                                <tr key={p.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <td style={{ padding: '15px 20px' }}>
                                        <div style={{ fontWeight: '600' }}>{p.name}</div>
                                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{p.product_code}</div>
                                    </td>
                                    <td style={{ padding: '15px 20px' }}>{p.category}</td>
                                    <td style={{ padding: '15px 20px' }}>${p.purchase_price}</td>
                                    <td style={{ padding: '15px 20px', fontWeight: '600', color: 'var(--success)' }}>${p.selling_price}</td>
                                    <td style={{ padding: '15px 20px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ fontSize: '18px', fontWeight: '700' }}>{p.quantity}</span>
                                            {p.quantity <= p.min_stock_limit && <AlertTriangle size={16} color="var(--accent)" />}
                                        </div>
                                    </td>
                                    <td style={{ padding: '15px 20px' }}>
                                        <span style={{
                                            padding: '4px 12px',
                                            borderRadius: '12px',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            background: p.quantity <= p.min_stock_limit ? 'rgba(255, 107, 107, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                                            color: p.quantity <= p.min_stock_limit ? 'var(--accent)' : 'var(--success)'
                                        }}>
                                            {p.quantity <= p.min_stock_limit ? 'Low Stock' : 'In Stock'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '15px 20px' }}>
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <button onClick={() => handleOpenModal(p)} style={{ background: 'transparent', color: 'var(--primary)', border: 'none', cursor: 'pointer' }}>
                                                <Edit2 size={18} />
                                            </button>
                                            <button onClick={() => handleDelete(p.id)} style={{ background: 'transparent', color: 'var(--accent)', border: 'none', cursor: 'pointer' }}>
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                    <div className="glass" style={{ width: '500px', padding: '30px', maxHeight: '90vh', overflowY: 'auto' }}>
                        <h3>{editProduct ? 'Edit Product' : 'Add New Product'}</h3>
                        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label>Product Name</label>
                                    <input type="text" className="input-field" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                                </div>
                                <div>
                                    <label>Product Code</label>
                                    <input type="text" className="input-field" value={formData.product_code} onChange={e => setFormData({ ...formData, product_code: e.target.value })} required />
                                </div>
                                <div>
                                    <label>Category</label>
                                    <input type="text" className="input-field" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} required placeholder="Enter category" />
                                </div>
                                <div>
                                    <label>Purchase Price</label>
                                    <input type="number" step="0.01" className="input-field" value={formData.purchase_price} onChange={e => setFormData({ ...formData, purchase_price: e.target.value })} required />
                                </div>
                                <div>
                                    <label>Selling Price</label>
                                    <input type="number" step="0.01" className="input-field" value={formData.selling_price} onChange={e => setFormData({ ...formData, selling_price: e.target.value })} required />
                                </div>
                                <div>
                                    <label>Initial Quantity</label>
                                    <input type="number" className="input-field" value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: e.target.value })} required />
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

export default Inventory;
