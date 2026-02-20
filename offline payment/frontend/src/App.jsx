import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Rates from './pages/Rates';

import Inventory from './pages/Inventory';
import Billing from './pages/Billing';
import Customers from './pages/Customers';
import Login from './pages/Login';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="rates" element={<Rates />} />
                    <Route path="inventory" element={<Inventory />} />
                    <Route path="billing" element={<Billing />} />
                    <Route path="customers" element={<Customers />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
