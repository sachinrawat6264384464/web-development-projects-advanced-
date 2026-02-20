import React, { useState } from 'react';
import Dashboard from './components/Dashboard';

function App() {
    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-blue-800 text-white p-4 shadow-md">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Federated Medication Adherence</h1>
                    <span className="text-sm bg-blue-700 px-3 py-1 rounded-full">Secure & Private</span>
                </div>
            </header>
            <main className="container mx-auto p-4">
                <Dashboard />
            </main>
        </div>
    );
}

export default App;
