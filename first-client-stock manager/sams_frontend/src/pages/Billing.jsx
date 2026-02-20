import { useState, useEffect } from 'react';
import api from '../api/axios';
import Layout from '../components/Layout';
import { ShoppingCart, Plus, Trash2, Printer, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const Billing = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [customerName, setCustomerName] = useState('');

    // Selection State
    const [selectedProduct, setSelectedProduct] = useState('');
    const [selectedSize, setSelectedSize] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState('');
    const [lastBill, setLastBill] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        const res = await api.get('products/');
        setProducts(res.data);
    };

    const handleAddToCart = () => {
        if (!selectedProduct || !selectedSize || quantity <= 0) return;

        const product = products.find(p => p.id === parseInt(selectedProduct));
        const sizeObj = product.sizes.find(s => s.id === parseInt(selectedSize));

        if (sizeObj.quantity < quantity) {
            setMessage(`Only ${sizeObj.quantity} left in stock!`);
            return;
        }

        const item = {
            product_id: product.id,
            product_name: product.name,
            school: product.school,
            product_size_id: sizeObj.id,
            size: sizeObj.size,
            quantity: parseInt(quantity),
            price: parseFloat(product.price),
            total: parseFloat(product.price) * parseInt(quantity)
        };

        setCart([...cart, item]);
        setMessage('');

        // Reset inputs
        setSelectedSize('');
        setQuantity(1);
    };

    const removeFromCart = (index) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
    };

    const calculateTotal = () => cart.reduce((sum, item) => sum + item.total, 0);

    const handleSubmitBill = async () => {
        if (cart.length === 0) return;

        try {
            const payload = {
                customer_name: customerName,
                items: cart
            };
            const res = await api.post('bills/', payload);
            setLastBill(res.data);
            setCart([]);
            setCustomerName('');
            fetchProducts(); // Refresh stock
            setMessage('Bill created successfully!');
        } catch (error) {
            setMessage('Failed to create bill. ' + (error.response?.data?.error || ''));
        }
    };

    const generatePDF = () => {
        if (!lastBill) return;

        const doc = new jsPDF();
        doc.setFontSize(20);
        doc.text("INVOICE", 105, 20, null, null, "center");

        doc.setFontSize(12);
        doc.text(`Bill No: ${lastBill.bill_number}`, 20, 40);
        doc.text(`Date: ${new Date(lastBill.date).toLocaleDateString()}`, 20, 50);
        doc.text(`Customer: ${lastBill.customer_name}`, 20, 60);

        const tableColumn = ["Item", "Size", "Qty", "Price", "Amount"];
        const tableRows = [];

        lastBill.items.forEach(item => {
            const itemData = [
                item.product_name,
                item.size,
                item.quantity,
                item.price,
                item.subtotal
            ];
            tableRows.push(itemData);
        });

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 70,
        });

        doc.text(`Total Amount: ${lastBill.total_amount}`, 140, doc.lastAutoTable.finalY + 15);

        doc.save(`${lastBill.bill_number}.pdf`);
    };

    const productObj = products.find(p => p.id === parseInt(selectedProduct));

    return (
        <Layout>
            <div className="flex gap-6 h-[calc(100vh-8rem)]">
                {/* Left Side: Product Selection */}
                <div className="w-1/2 flex flex-col gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <h2 className="text-xl font-bold mb-4 text-slate-800">Add Items to Bill</h2>
                        {message && <p className="mb-4 text-red-500 text-sm font-bold">{message}</p>}

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Product</label>
                                <select
                                    className="w-full p-3 border rounded-lg bg-slate-50"
                                    value={selectedProduct}
                                    onChange={e => {
                                        setSelectedProduct(e.target.value);
                                        setSelectedSize('');
                                    }}
                                >
                                    <option value="">Select Product...</option>
                                    {products.map(p => (
                                        <option key={p.id} value={p.id}>{p.name} - {p.school}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Size</label>
                                    <select
                                        className="w-full p-3 border rounded-lg bg-slate-50"
                                        value={selectedSize}
                                        onChange={e => setSelectedSize(e.target.value)}
                                        disabled={!selectedProduct}
                                    >
                                        <option value="">Select Size...</option>
                                        {productObj?.sizes.map(s => (
                                            <option key={s.id} value={s.id}>{s.size} (Stock: {s.quantity})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="w-24">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Qty</label>
                                    <input
                                        type="number"
                                        className="w-full p-3 border rounded-lg bg-slate-50"
                                        value={quantity}
                                        onChange={e => setQuantity(e.target.value)}
                                        min="1"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold flex items-center justify-center gap-2 mt-4 transition-all"
                            >
                                <Plus size={20} /> Add to Bill
                            </button>
                        </div>
                    </div>

                    {lastBill && (
                        <div className="bg-green-50 border border-green-200 p-6 rounded-2xl text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <Printer size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-green-800 mb-2">Bill Generated Successfully!</h3>
                            <p className="text-green-700 mb-4">Invoice #{lastBill.bill_number}</p>
                            <button
                                onClick={generatePDF}
                                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 mx-auto shadow-lg shadow-green-900/20"
                            >
                                <Download size={20} /> Download Invoice
                            </button>
                        </div>
                    )}
                </div>

                {/* Right Side: Cart Summary */}
                <div className="w-1/2 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 bg-slate-50 border-b border-slate-200">
                        <input
                            type="text"
                            placeholder="Customer Name (Optional)"
                            className="w-full p-3 border border-slate-200 rounded-lg bg-white"
                            value={customerName}
                            onChange={e => setCustomerName(e.target.value)}
                        />
                    </div>

                    <div className="flex-1 overflow-y-auto p-4">
                        {cart.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-slate-400">
                                <ShoppingCart size={48} className="mb-4 opacity-50" />
                                <p>Cart is empty</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {cart.map((item, index) => (
                                    <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 group">
                                        <div>
                                            <h4 className="font-bold text-slate-800">{item.product_name}</h4>
                                            <p className="text-sm text-slate-500">Size: {item.size} • Qty: {item.quantity}</p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold text-slate-900">₹{item.total}</span>
                                            <button
                                                onClick={() => removeFromCart(index)}
                                                className="text-slate-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="p-6 border-t border-slate-200 bg-slate-50">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-slate-500">Total Amount</span>
                            <span className="text-3xl font-bold text-slate-900">₹{calculateTotal()}</span>
                        </div>
                        <button
                            onClick={handleSubmitBill}
                            disabled={cart.length === 0}
                            className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-lg transition-all ${cart.length === 0 ? 'bg-slate-300 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/20 active:scale-95'
                                }`}
                        >
                            Generate Bill
                        </button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Billing;
