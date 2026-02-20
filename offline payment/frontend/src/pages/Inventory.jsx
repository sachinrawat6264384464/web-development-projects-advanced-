import React, { useState, useEffect } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import api from '../services/api';

const Inventory = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await api.get('inventory/products/');
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newItem, setNewItem] = useState({
        sku: '', name: '', category: 'RING', metal_type: 'GOLD',
        purity: '22K', gross_weight: '', making_charges: '', status: 'AVAILABLE'
    });

    const categories = ['RING', 'CHAIN', 'NECKLACE', 'BANGLES', 'EARRINGS', 'BRACELET', 'OTHER'];

    const handleAddItem = async (e) => {
        e.preventDefault();
        try {
            await api.post('inventory/products/', newItem);
            setIsModalOpen(false);
            fetchProducts();
            // Reset form
            setNewItem({
                sku: '', name: '', category: 'RING', metal_type: 'GOLD',
                purity: '22K', gross_weight: '', making_charges: '', status: 'AVAILABLE'
            });
        } catch (err) {
            console.error(err);
            alert("Failed to add product");
        }
    };

    return (
        <div className="space-y-6 relative">
            {/* Modal Overlay */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6 border-b pb-4">
                            <h3 className="text-xl font-bold font-serif text-primary-900">Add New Product</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-neutral-400 hover:text-red-500">
                                <Plus size={24} className="rotate-45" />
                            </button>
                        </div>

                        <form onSubmit={handleAddItem} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">SKU Code</label>
                                    <input
                                        required
                                        className="input-field"
                                        value={newItem.sku}
                                        onChange={(e) => setNewItem({ ...newItem, sku: e.target.value })}
                                        placeholder="e.g. RG-001"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Example Name</label>
                                    <input
                                        required
                                        className="input-field"
                                        value={newItem.name}
                                        onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                                        placeholder="Gold Ring 22k"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Category</label>
                                    <select
                                        className="input-field"
                                        value={newItem.category}
                                        onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                                    >
                                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Purity</label>
                                    <select
                                        className="input-field"
                                        value={newItem.purity}
                                        onChange={(e) => setNewItem({ ...newItem, purity: e.target.value })}
                                    >
                                        <option value="24K">24K (999)</option>
                                        <option value="22K">22K (916)</option>
                                        <option value="18K">18K (750)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Gross Weight (g)</label>
                                    <input
                                        type="number"
                                        step="0.001"
                                        required
                                        className="input-field"
                                        value={newItem.gross_weight}
                                        onChange={(e) => setNewItem({ ...newItem, gross_weight: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-neutral-500 uppercase mb-1">Making Charges (₹)</label>
                                    <input
                                        type="number"
                                        className="input-field"
                                        value={newItem.making_charges}
                                        onChange={(e) => setNewItem({ ...newItem, making_charges: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="pt-4 flex space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 px-4 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 btn-primary"
                                >
                                    Save Product
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-neutral-800">Inventory Management</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn-primary flex items-center space-x-2"
                >
                    <Plus size={18} />
                    <span>Add Item</span>
                </button>
            </div>

            {/* Filters */}
            <div className="card p-4 flex gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-2.5 text-neutral-400" size={20} />
                    <input type="text" placeholder="Search by SKU or Name..." className="input-field pl-10" />
                </div>
                <button className="px-4 py-2 border border-neutral-300 rounded-lg hover:bg-neutral-50 flex items-center space-x-2 text-neutral-600">
                    <Filter size={18} />
                    <span>Filters</span>
                </button>
            </div>

            {/* Table */}
            <div className="card overflow-hidden p-0">
                <table className="w-full text-left">
                    <thead className="bg-neutral-50 text-neutral-500 font-medium border-b border-neutral-200">
                        <tr>
                            <th className="px-6 py-3">SKU</th>
                            <th className="px-6 py-3">Product Name</th>
                            <th className="px-6 py-3">Category</th>
                            <th className="px-6 py-3">Metal / Purity</th>
                            <th className="px-6 py-3 text-right">Weight (g)</th>
                            <th className="px-6 py-3">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                        {loading ? (
                            <tr><td colSpan="6" className="text-center py-8">Loading data...</td></tr>
                        ) : products.map((product) => (
                            <tr key={product.id} className="hover:bg-neutral-50">
                                <td className="px-6 py-4 font-mono text-sm">{product.sku}</td>
                                <td className="px-6 py-4 font-medium">{product.name}</td>
                                <td className="px-6 py-4 text-neutral-500">{product.category}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${product.metal_type === 'GOLD' ? 'bg-yellow-100 text-yellow-700' : 'bg-neutral-100 text-neutral-700'
                                        }`}>
                                        {product.metal_type} {product.purity}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right font-mono">{product.gross_weight}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs ${product.status === 'AVAILABLE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                        {product.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Inventory;
