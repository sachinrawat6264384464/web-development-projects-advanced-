import React, { useState } from 'react';
import TrainingMonitor from './TrainingMonitor';
import PredictionForm from './PredictionForm';
import axios from 'axios';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('training');

    return (
        <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex border-b mb-6">
                <button
                    className={`px-4 py-2 font-medium ${activeTab === 'training' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-blue-500'}`}
                    onClick={() => setActiveTab('training')}
                >
                    Federated Training Monitor
                </button>
                <button
                    className={`px-4 py-2 font-medium ${activeTab === 'predict' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-blue-500'}`}
                    onClick={() => setActiveTab('predict')}
                >
                    Risk Prediction & Explainability
                </button>
            </div>

            {activeTab === 'training' ? (
                <TrainingMonitor />
            ) : (
                <PredictionForm />
            )}
        </div>
    );
};

export default Dashboard;
