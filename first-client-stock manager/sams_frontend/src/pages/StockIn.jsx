import { useState, useEffect } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { Save, AlertCircle } from 'lucide-react';

const StockIn = () => {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState('');
    const [selectedSize, setSelectedSize] = useState('');
    const [quantity, setQuantity] = useState('');
    const [supplier, setSupplier] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await api.get('products/');
                setProducts(res.data);
            } catch (error) {
                console.error("Error fetching products", error);
            }
        };
        fetchProducts();
    }, []);

    const product = products.find(p => p.id === parseInt(selectedProduct));
    const sizes = product ? product.sizes : [];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            await api.post('stock/in/', {
                product_size: selectedSize,
                quantity: parseInt(quantity),
                supplier
            });
            setMessage({ type: 'success', text: 'Stock updated successfully!' });
            setQuantity('');
            setSupplier('');
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to update stock. Try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Save className="text-blue-600" /> Stock In Entry
                </h2>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                    {message.text && (
                        <div className={`p-4 rounded-lg mb-6 flex items-center gap-2 ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                            <AlertCircle size={20} />
                            {message.text}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block font-medium text-slate-700 mb-2">Select Product</label>
                            <select
                                className="w-full p-4 border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                value={selectedProduct}
                                onChange={(e) => {
                                    setSelectedProduct(e.target.value);
                                    setSelectedSize('');
                                }}
                                required
                            >
                                <option value="">-- Choose Product --</option>
                                {products.map(p => (
                                    <option key={p.id} value={p.id}>{p.name} - {p.school}</option>
                                ))}
                            </select>
                        </div>

                        {selectedProduct && (
                            <div>
                                <label className="block font-medium text-slate-700 mb-2">Select Size</label>
                                <select
                                    className="w-full p-4 border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    value={selectedSize}
                                    onChange={(e) => setSelectedSize(e.target.value)}
                                    required
                                >
                                    <option value="">-- Choose Size --</option>
                                    {sizes.map(s => (
                                        <option key={s.id} value={s.id}>{s.size} (Current Qty: {s.quantity})</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block font-medium text-slate-700 mb-2">Quantity to Add</label>
                                <input
                                    type="number"
                                    className="w-full p-4 border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="0"
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                    min="1"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block font-medium text-slate-700 mb-2">Supplier (Optional)</label>
                                <input
                                    type="text"
                                    className="w-full p-4 border border-slate-200 rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="Supplier Name"
                                    value={supplier}
                                    onChange={(e) => setSupplier(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 rounded-xl font-bold text-lg text-white transition-all shadow-lg shadow-blue-900/20 active:scale-95 ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                        >
                            {loading ? 'Updating...' : 'Confirm Stock In'}
                        </button>
                    </form>
                </div>
            </div>
        </Layout>
    );
};

export default StockIn;
