import React, { useState, useEffect } from 'react';
import { Save, History } from 'lucide-react';
import api from '../services/api';

const Rates = () => {
    const [goldRate, setGoldRate] = useState({ metal_type: 'GOLD', purity: '22K', rate_per_gram: '' });
    const [silverRate, setSilverRate] = useState({ metal_type: 'SILVER', purity: '925', rate_per_gram: '' });
    const [loading, setLoading] = useState(false);

    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchLatestRates();
        fetchRatesHistory();
    }, []);

    const fetchLatestRates = async () => {
        try {
            const res = await api.get('inventory/rates/latest/');
            if (res.data.GOLD) setGoldRate(res.data.GOLD);
            if (res.data.SILVER) setSilverRate(res.data.SILVER);
        } catch (error) {
            console.error("Error fetching latest rates:", error);
        }
    };

    const fetchRatesHistory = async () => {
        try {
            const res = await api.get('inventory/rates/');
            setHistory(res.data);
        } catch (error) {
            console.error("Error fetching history:", error);
        }
    };

    const handleUpdate = async (rateData) => {
        setLoading(true);
        // Ensure we don't send the ID if it's a new entry (though backend might ignore it)
        const payload = { ...rateData };
        delete payload.id;
        delete payload.updated_at;
        delete payload.date;

        try {
            await api.post('inventory/rates/', payload);
            alert("Rate Updated Successfully!");
            fetchLatestRates();
            fetchRatesHistory();
        } catch (error) {
            console.error(error);
            alert("Failed to update rate: " + (error.response?.data?.error || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Gold Card */}
                <div className="card border-t-4 border-yellow-500">
                    <h3 className="text-xl font-bold text-yellow-600 mb-6 flex items-center">
                        Gold Rate (Today)
                    </h3>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1">Purity</label>
                            <select
                                className="input-field"
                                value={goldRate.purity}
                                onChange={(e) => setGoldRate({ ...goldRate, purity: e.target.value })}
                            >
                                <option value="24K">24K (Pure)</option>
                                <option value="22K">22K (Standard)</option>
                                <option value="18K">18K</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1">Rate (₹ / gram)</label>
                            <input
                                type="number"
                                className="input-field text-lg font-bold"
                                placeholder="0.00"
                                value={goldRate.rate_per_gram}
                                onChange={(e) => setGoldRate({ ...goldRate, rate_per_gram: e.target.value })}
                            />
                        </div>
                        <button
                            className="btn-primary w-full flex items-center justify-center space-x-2 bg-yellow-600 hover:bg-yellow-700"
                            onClick={() => handleUpdate(goldRate)}
                            disabled={loading}
                        >
                            <Save size={18} />
                            <span>Update Gold Rate</span>
                        </button>
                    </div>
                </div>

                {/* Silver Card */}
                <div className="card border-t-4 border-neutral-400">
                    <h3 className="text-xl font-bold text-neutral-600 mb-6 flex items-center">
                        Silver Rate (Today)
                    </h3>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1">Purity</label>
                            <select
                                className="input-field"
                                value={silverRate.purity}
                                onChange={(e) => setSilverRate({ ...silverRate, purity: e.target.value })}
                            >
                                <option value="999">999 (Pure)</option>
                                <option value="925">925 (Sterling)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 mb-1">Rate (₹ / gram)</label>
                            <input
                                type="number"
                                className="input-field text-lg font-bold"
                                placeholder="0.00"
                                value={silverRate.rate_per_gram}
                                onChange={(e) => setSilverRate({ ...silverRate, rate_per_gram: e.target.value })}
                            />
                        </div>
                        <button
                            className="btn-primary w-full flex items-center justify-center space-x-2 bg-neutral-600 hover:bg-neutral-700"
                            onClick={() => handleUpdate(silverRate)}
                            disabled={loading}
                        >
                            <Save size={18} />
                            <span>Update Silver Rate</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* History Table Placeholder */}
            <div className="card">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-lg">Rate History</h4>
                    <button className="text-primary-600 text-sm hover:underline flex items-center">
                        <History size={16} className="mr-1" /> View All
                    </button>
                </div>
                <div className="overflow-x-auto">
                    {history.length === 0 ? (
                        <div className="h-32 bg-neutral-50 rounded flex items-center justify-center text-neutral-400">
                            No history available
                        </div>
                    ) : (
                        <table className="w-full text-left text-sm">
                            <thead className="bg-neutral-50 text-neutral-500 font-medium">
                                <tr>
                                    <th className="px-4 py-2">Date</th>
                                    <th className="px-4 py-2">Metal</th>
                                    <th className="px-4 py-2">Purity</th>
                                    <th className="px-4 py-2 text-right">Rate/g</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-100">
                                {history.slice(0, 5).map((h) => (
                                    <tr key={h.id}>
                                        <td className="px-4 py-2">{new Date(h.date).toLocaleDateString()}</td>
                                        <td className="px-4 py-2 font-bold">{h.metal_type}</td>
                                        <td className="px-4 py-2">{h.purity}</td>
                                        <td className="px-4 py-2 text-right font-mono font-bold text-primary-700">₹{h.rate_per_gram}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Rates;
