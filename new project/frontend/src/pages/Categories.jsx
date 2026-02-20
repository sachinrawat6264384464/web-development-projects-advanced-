import React, { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editCategory, setEditCategory] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '' });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        const res = await api.get('categories/');
        setCategories(res.data);
    };

    const handleOpenModal = (cat = null) => {
        if (cat) {
            setEditCategory(cat);
            setFormData(cat);
        } else {
            setEditCategory(null);
            setFormData({ name: '', description: '' });
        }
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editCategory) {
            await api.put(`categories/${editCategory.id}/`, formData);
        } else {
            await api.post('categories/', formData);
        }
        setShowModal(false);
        fetchCategories();
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this category?')) {
            await api.delete(`categories/${id}/`);
            fetchCategories();
        }
    };

    return (
        <div style={{ marginLeft: '300px', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Categories</h2>
                <button className="btn-primary" onClick={() => handleOpenModal()}>
                    <Plus size={18} /> Add Category
                </button>
            </div>

            <div className="glass" style={{ padding: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                    {categories.map(c => (
                        <div key={c.id} className="glass" style={{ padding: '20px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <h4 style={{ fontSize: '18px', fontWeight: '600' }}>{c.name}</h4>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button onClick={() => handleOpenModal(c)} style={{ background: 'transparent', color: 'var(--primary)' }}><Edit2 size={16} /></button>
                                    <button onClick={() => handleDelete(c.id)} style={{ background: 'transparent', color: 'var(--accent)' }}><Trash2 size={16} /></button>
                                </div>
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{c.description || 'No description provided'}</p>
                        </div>
                    ))}
                </div>
            </div>

            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
                    <div className="glass" style={{ width: '400px', padding: '30px' }}>
                        <h3>{editCategory ? 'Edit Category' : 'Add Category'}</h3>
                        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
                            <div style={{ marginBottom: '15px' }}>
                                <label>Name</label>
                                <input type="text" className="input-field" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                            </div>
                            <div style={{ marginBottom: '15px' }}>
                                <label>Description</label>
                                <textarea className="input-field" rows="3" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}></textarea>
                            </div>
                            <div style={{ marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                                <button type="button" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--glass-border)' }} onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Categories;
