import React, { useState, useMemo } from 'react';
import { Plus, Trash, Printer, Search, Calculator } from 'lucide-react';
import api from '../services/api';

const Billing = () => {
    const [customer, setCustomer] = useState({ name: '', mobile: '', address: '' });
    const [items, setItems] = useState([]);
    const [newItem, setNewItem] = useState({
        name: '',
        weight: '',
        purity: '22K',
        metal: 'GOLD',
        makingCharges: '',
        rate: '7200' // Mock default, ideally fetch from daily rate
    });

    const [latestRates, setLatestRates] = useState(null);

    React.useEffect(() => {
        const fetchRates = async () => {
            try {
                const res = await api.get('inventory/rates/latest/');
                setLatestRates(res.data);
                if (res.data.GOLD) {
                    setNewItem(prev => ({ ...prev, rate: res.data.GOLD.rate_per_gram }));
                }
            } catch (error) {
                console.error("Error fetching rates", error);
            }
        };
        fetchRates();
    }, []);

    const handleMetalChange = (metal) => {
        let rate = newItem.rate;
        if (latestRates) {
            if (metal === 'GOLD' && latestRates.GOLD) rate = latestRates.GOLD.rate_per_gram;
            if (metal === 'SILVER' && latestRates.SILVER) rate = latestRates.SILVER.rate_per_gram;
        }
        setNewItem({ ...newItem, metal, rate });
    };

    const addItem = () => {
        if (!newItem.name || !newItem.weight || !newItem.rate) return;
        const itemTotal = (parseFloat(newItem.weight) * parseFloat(newItem.rate)) + parseFloat(newItem.makingCharges || 0);
        setItems([...items, { ...newItem, total: itemTotal, id: Date.now() }]);
        // Keep current metal and rate for next item
        setNewItem({ ...newItem, name: '', weight: '', makingCharges: '' });
    };

    const removeItem = (id) => {
        setItems(items.filter(i => i.id !== id));
    };

    const totals = useMemo(() => {
        const subtotal = items.reduce((acc, curr) => acc + curr.total, 0);
        const gst = subtotal * 0.03; // 3% GST standard for Gold
        return { subtotal, gst, grandTotal: subtotal + gst };
    }, [items]);

    const [generating, setGenerating] = useState(false);

    const handleGenerateBill = async () => {
        if (!customer.mobile || !customer.name) {
            alert("Please provide customer details (Name & Mobile)");
            return;
        }
        if (items.length === 0) {
            alert("Please add at least one item to the bill");
            return;
        }

        setGenerating(true);
        try {
            const response = await api.post('billing/invoices/generate-bill/', {
                customer,
                items,
                totals
            });
            alert("Invoice Generated Successfully! Invoice ID: " + response.data.invoice_number);
            // Optional: reset form after success
            setItems([]);
            setCustomer({ name: '', mobile: '', address: '' });
        } catch (error) {
            console.error("Failed to generate bill", error);
            alert("Error generating bill: " + (error.response?.data?.error || error.message));
        } finally {
            setGenerating(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-100px)]">
            {/* Left: Input Area */}
            <div className="lg:col-span-2 space-y-6 overflow-y-auto pr-2">
                {/* Customer Details */}
                <div className="card bg-white shadow-sm border border-neutral-200">
                    <h3 className="text-lg font-bold mb-4 flex items-center text-primary-800">
                        <span className="bg-primary-100 p-2 rounded-full mr-3"><Search size={18} /></span>
                        Customer Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            placeholder="Mobile Number"
                            className="input-field"
                            value={customer.mobile}
                            onChange={(e) => setCustomer({ ...customer, mobile: e.target.value })}
                        />
                        <input
                            placeholder="Customer Name"
                            className="input-field"
                            value={customer.name}
                            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                        />
                        <input
                            placeholder="Address (Optional)"
                            className="input-field md:col-span-2"
                            value={customer.address}
                            onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                        />
                    </div>
                </div>

                {/* Add Item Form */}
                <div className="card bg-white shadow-sm border border-neutral-200">
                    <h3 className="text-lg font-bold mb-4 flex items-center text-primary-800">
                        <span className="bg-primary-100 p-2 rounded-full mr-3"><Plus size={18} /></span>
                        Add Item to Invoice
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                        <div className="col-span-2">
                            <label className="text-xs font-bold text-neutral-500 uppercase">Item Name</label>
                            <input
                                placeholder="e.g. Gold Ring"
                                className="input-field"
                                value={newItem.name}
                                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-neutral-500 uppercase">Metal</label>
                            <select
                                className="input-field"
                                value={newItem.metal}
                                onChange={(e) => handleMetalChange(e.target.value)}
                            >
                                <option value="GOLD">Gold</option>
                                <option value="SILVER">Silver</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-neutral-500 uppercase">Purity</label>
                            <select
                                className="input-field"
                                value={newItem.purity}
                                onChange={(e) => setNewItem({ ...newItem, purity: e.target.value })}
                            >
                                {newItem.metal === 'GOLD' ? (
                                    <>
                                        <option value="24K">24K</option>
                                        <option value="22K">22K</option>
                                        <option value="18K">18K</option>
                                    </>
                                ) : (
                                    <>
                                        <option value="999">999</option>
                                        <option value="925">925</option>
                                    </>
                                )}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-neutral-500 uppercase">Weight (g)</label>
                            <input
                                type="number"
                                placeholder="0.000"
                                className="input-field"
                                value={newItem.weight}
                                onChange={(e) => setNewItem({ ...newItem, weight: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-neutral-500 uppercase">Rate/g</label>
                            <input
                                type="number"
                                className="input-field"
                                value={newItem.rate}
                                onChange={(e) => setNewItem({ ...newItem, rate: e.target.value })}
                            />
                        </div>
                        <div className="col-span-2 md:col-span-1">
                            <label className="text-xs font-bold text-neutral-500 uppercase">Making Chg</label>
                            <input
                                type="number"
                                placeholder="0"
                                className="input-field"
                                value={newItem.makingCharges}
                                onChange={(e) => setNewItem({ ...newItem, makingCharges: e.target.value })}
                            />
                        </div>
                        <div className="col-span-2 md:col-span-1 flex items-end">
                            <button
                                onClick={addItem}
                                className="btn-primary w-full py-2.5 flex justify-center items-center"
                            >
                                <Plus size={18} className="mr-2" /> Add
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Cart / Bill Summary */}
            <div className="card flex flex-col h-full bg-neutral-900 text-white border-0 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-primary-900 rounded-full blur-[80px] opacity-20 pointer-events-none"></div>

                <h3 className="text-xl font-serif font-bold text-primary-300 mb-6 flex items-center z-10">
                    <span className="mr-3 bg-white/10 p-2 rounded-lg"><Calculator size={20} /></span>
                    Current Invoice
                </h3>

                <div className="flex-1 overflow-auto space-y-3 pr-2 z-10 custom-scrollbar">
                    {items.length === 0 ? (
                        <div className="text-center text-neutral-500 mt-10 p-8 border-2 border-dashed border-neutral-700 rounded-xl">
                            <p>No items added yet</p>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="bg-white/5 p-3 rounded-lg flex justify-between items-center group hover:bg-white/10 transition-colors">
                                <div>
                                    <p className="font-bold text-sm">{item.name}</p>
                                    <p className="text-xs text-neutral-400">
                                        {item.weight}g x ₹{item.rate} + ₹{item.makingCharges} MC
                                    </p>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <span className="font-mono font-bold text-primary-300">₹{item.total.toFixed(2)}</span>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-neutral-500 hover:text-red-400 transition-colors p-1"
                                    >
                                        <Trash size={16} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="border-t border-neutral-700 pt-6 space-y-3 z-10 bg-neutral-900 mt-4">
                    <div className="flex justify-between text-neutral-400 text-sm">
                        <span>Subtotal (Metal + MC)</span>
                        <span>₹{totals.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-neutral-400 text-sm">
                        <span>GST (3%)</span>
                        <span>₹{totals.gst.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-2xl font-bold text-yellow-500 pt-4 border-t border-dashed border-neutral-800 mt-2">
                        <span>Total Pay</span>
                        <span>₹{totals.grandTotal.toFixed(2)}</span>
                    </div>

                    <button
                        onClick={handleGenerateBill}
                        disabled={generating}
                        className="w-full bg-gradient-to-r from-primary-600 to-yellow-600 hover:from-primary-500 hover:to-yellow-500 text-white py-4 rounded-xl font-bold mt-6 shadow-lg transform transition-transform active:scale-[0.98] flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                        <Printer size={20} />
                        <span>{generating ? 'Generating...' : 'Generate & Print Invoice'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Billing;
