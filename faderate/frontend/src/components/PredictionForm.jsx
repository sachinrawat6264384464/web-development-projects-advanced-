import React, { useState } from 'react';
import axios from 'axios';

const PredictionForm = () => {
    const [formData, setFormData] = useState({
        age_group: 1,
        num_meds: 3,
        dosage_freq: 2,
        refill_delay: 0,
        missed_doses: 0,
        side_effects: 0,
        follow_up_gap: 30
    });

    const [result, setResult] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: parseInt(e.target.value) });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/predict/', formData);
            setResult(response.data);
        } catch (error) {
            alert("Error predicting: " + error.message);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
                <h3 className="text-lg font-semibold mb-4">Patient Data Input</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Age Group (0-3)</label>
                            <select name="age_group" value={formData.age_group} onChange={handleChange} className="mt-1 block w-full border rounded p-2">
                                <option value="0">0-18</option>
                                <option value="1">19-40</option>
                                <option value="2">41-60</option>
                                <option value="3">60+</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Medications Count</label>
                            <input type="number" name="num_meds" value={formData.num_meds} onChange={handleChange} className="mt-1 block w-full border rounded p-2" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Refill Delay (Days)</label>
                            <input type="number" name="refill_delay" value={formData.refill_delay} onChange={handleChange} className="mt-1 block w-full border rounded p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Missed Doses (Month)</label>
                            <input type="number" name="missed_doses" value={formData.missed_doses} onChange={handleChange} className="mt-1 block w-full border rounded p-2" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Side Effects Reported?</label>
                        <select name="side_effects" value={formData.side_effects} onChange={handleChange} className="mt-1 block w-full border rounded p-2">
                            <option value="0">No</option>
                            <option value="1">Yes</option>
                        </select>
                    </div>

                    <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-medium">
                        Analyze Risk
                    </button>
                </form>
            </div>

            <div>
                <h3 className="text-lg font-semibold mb-4">Analysis Result</h3>
                {result ? (
                    <div className="bg-gray-50 border rounded p-6">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-gray-600">Risk Score</span>
                            <span className={`text-2xl font-bold ${result.risk_score > 50 ? 'text-red-600' : 'text-green-600'}`}>
                                {result.risk_score}/100
                            </span>
                        </div>

                        <div className="mb-4">
                            <div className="text-sm text-gray-500 mb-1">Prediction</div>
                            <div className="font-medium text-lg">
                                {result.prediction === 1 ? "Treatment Failure Likely" : "Treatment Success Likely"}
                            </div>
                        </div>

                        <div>
                            <div className="text-sm font-semibold text-gray-700 mb-2">Explainability Factors (Top Contributors):</div>
                            <div className="flex flex-wrap gap-2">
                                {result.reasons && result.reasons.length > 0 ? (
                                    result.reasons.map(r => (
                                        <span key={r} className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded border border-red-200">
                                            {r}
                                        </span>
                                    ))
                                ) : (
                                    <span className="text-sm text-gray-500">No significant risk factors detected.</span>
                                )}
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="h-48 border-2 border-dashed rounded flex items-center justify-center text-gray-400">
                        Result will appear here
                    </div>
                )}
            </div>
        </div>
    );
};

export default PredictionForm;
