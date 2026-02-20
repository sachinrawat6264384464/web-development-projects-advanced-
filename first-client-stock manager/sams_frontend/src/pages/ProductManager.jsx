import { useState, useEffect } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { Plus, ChevronDown, ChevronUp, PlusCircle } from 'lucide-react';

const ProductManager = () => {
    const [products, setProducts] = useState([]);
    const [expandedProduct, setExpandedProduct] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showSizeModal, setShowSizeModal] = useState(false);
    const [selectedProductForSize, setSelectedProductForSize] = useState(null);

    // Form States
    const [newProduct, setNewProduct] = useState({ name: '', school: '', category: 'Blazer', price: '' });
    const [newSize, setNewSize] = useState({ size: '', quantity: 0 });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await api.get('products/');
            setProducts(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await api.post('products/', newProduct);
            setShowAddModal(false);
            setNewProduct({ name: '', school: '', category: 'Blazer', price: '' });
            fetchProducts();
        } catch (error) {
            alert('Error adding product');
        }
    };

    const handleAddSize = async (e) => {
        e.preventDefault();
        if (!selectedProductForSize) return;
        try {
            await api.post(`products/${selectedProductForSize.id}/add_size/`, newSize);
            setShowSizeModal(false);
            setNewSize({ size: '', quantity: 0 });
            fetchProducts();
        } catch (error) {
            alert('Error adding size');
        }
    };

    return (
        <Layout>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Product Management</h2>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                    <Plus size={20} /> Add Product
                </button>
            </div>

            <div className="grid gap-4">
                {products.map((product) => (
                    <div key={product.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                        <div
                            className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
                            onClick={() => setExpandedProduct(expandedProduct === product.id ? null : product.id)}
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 font-bold">
                                    {product.name[0]}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-800">{product.name}</h3>
                                    <div className="text-sm text-slate-500 flex gap-2">
                                        <span>{product.school}</span> • <span>{product.category}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <span className="font-bold text-slate-700">₹{product.price}</span>
                                {expandedProduct === product.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </div>
                        </div>

                        {expandedProduct === product.id && (
                            <div className="bg-slate-50 p-4 border-t border-slate-100">
                                <div className="flex justify-between items-center mb-4">
                                    <h4 className="text-sm font-bold text-slate-600 uppercase tracking-wide">Available Sizes</h4>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedProductForSize(product);
                                            setShowSizeModal(true);
                                        }}
                                        className="text-blue-600 hover:bg-blue-100 px-3 py-1 rounded text-sm font-medium flex items-center gap-1 transition-colors"
                                    >
                                        <PlusCircle size={16} /> Add Size
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                                    {product.sizes.map((size) => (
                                        <div key={size.id} className="bg-white p-3 rounded-lg border border-slate-200 text-center">
                                            <div className="font-bold text-slate-800 text-lg">{size.size}</div>
                                            <div className={`text-xs font-bold mt-1 ${size.quantity < 5 ? 'text-red-500' : 'text-green-600'}`}>
                                                Qty: {size.quantity}
                                            </div>
                                        </div>
                                    ))}
                                    {product.sizes.length === 0 && (
                                        <div className="col-span-full text-center py-4 text-slate-400 italic">No sizes added yet.</div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Add Product Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6">
                        <h3 className="text-xl font-bold mb-4">Add New Product</h3>
                        <form onSubmit={handleAddProduct} className="space-y-4">
                            <input
                                className="w-full p-3 border rounded-lg" placeholder="Product Name (e.g. Blazer)"
                                value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} required
                            />
                            <input
                                className="w-full p-3 border rounded-lg" placeholder="School Name"
                                value={newProduct.school} onChange={e => setNewProduct({ ...newProduct, school: e.target.value })} required
                            />
                            <select
                                className="w-full p-3 border rounded-lg"
                                value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                            >
                                <option value="Blazer">Blazer</option>
                                <option value="Shirt">Shirt</option>
                                <option value="Pant">Pant</option>
                                <option value="Skirt">Skirt</option>
                                <option value="Other">Other</option>
                            </select>
                            <input
                                type="number" className="w-full p-3 border rounded-lg" placeholder="Price"
                                value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} required
                            />
                            <div className="flex gap-3 mt-6">
                                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 p-3 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                                <button type="submit" className="flex-1 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Add Product</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Add Size Modal */}
            {showSizeModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl w-full max-w-sm p-6">
                        <h3 className="text-xl font-bold mb-4">Add Size for {selectedProductForSize?.name}</h3>
                        <form onSubmit={handleAddSize} className="space-y-4">
                            <input
                                className="w-full p-3 border rounded-lg" placeholder="Size (e.g. 28, S, M)"
                                value={newSize.size} onChange={e => setNewSize({ ...newSize, size: e.target.value })} required
                            />
                            <input
                                type="number" className="w-full p-3 border rounded-lg" placeholder="Initial Quantity"
                                value={newSize.quantity} onChange={e => setNewSize({ ...newSize, quantity: e.target.value })}
                            />
                            <div className="flex gap-3 mt-6">
                                <button type="button" onClick={() => setShowSizeModal(false)} className="flex-1 p-3 text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
                                <button type="submit" className="flex-1 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save Size</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
};

export default ProductManager;
