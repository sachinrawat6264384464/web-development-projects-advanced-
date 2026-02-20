import React, { useState } from 'react';
import axios from 'axios';

const TrainingMonitor = () => {
    const [loading, setLoading] = useState(false);
    const [round, setRound] = useState(0);
    const [logs, setLogs] = useState([]);
    const [metrics, setMetrics] = useState({});

    const startRound = async () => {
        setLoading(true);
        setLogs(prev => [...prev, `Starting Global Round ${round + 1}...`]);

        try {
            // Simulate delay for "local training" visualization
            await new Promise(r => setTimeout(r, 1000));
            setLogs(prev => [...prev, "Distributing global model to hospitals..."]);

            await new Promise(r => setTimeout(r, 1500));
            setLogs(prev => [...prev, "Hospitals A, B, C training on local private data..."]);

            // Call API
            const response = await axios.post('http://127.0.0.1:8000/api/train/');
            const result = response.data;

            setMetrics(result.hospital_metrics);
            setLogs(prev => [...prev, "Receiving encrypted weights from hospitals..."]);
            await new Promise(r => setTimeout(r, 800));

            setLogs(prev => [...prev, "Aggregating weights (FedAvg)..."]);
            setLogs(prev => [...prev, "Global Model Updated."]);

            setRound(prev => prev + 1);
        } catch (error) {
            setLogs(prev => [...prev, `Error: ${error.message}`]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Federated Learning Status</h2>
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm font-medium">
                    Global Round: {round}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['Hospital_A', 'Hospital_B', 'Hospital_C'].map(hospital => (
                    <div key={hospital} className="border rounded p-4 bg-gray-50">
                        <div className="font-medium mb-2">{hospital}</div>
                        <div className="text-xs text-gray-500 mb-2">Status: {loading ? 'Training...' : 'Idle'}</div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: loading ? '60%' : '100%', transition: 'width 2s' }}></div>
                        </div>
                        {metrics[hospital] && (
                            <div className="mt-2 text-sm text-green-600">
                                Local Accuracy: {(metrics[hospital] * 100).toFixed(1)}%
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex justify-center">
                <button
                    onClick={startRound}
                    disabled={loading}
                    className={`px-6 py-3 rounded-lg text-white font-medium ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                >
                    {loading ? 'Processing Round...' : 'Start Federated Round'}
                </button>
            </div>

            <div className="bg-black text-green-400 p-4 rounded-lg h-48 overflow-y-auto font-mono text-sm">
                {logs.length === 0 ? "System Ready. Waiting for command." : logs.map((log, i) => (
                    <div key={i}>{'>'} {log}</div>
                ))}
            </div>
        </div>
    );
};

export default TrainingMonitor;
