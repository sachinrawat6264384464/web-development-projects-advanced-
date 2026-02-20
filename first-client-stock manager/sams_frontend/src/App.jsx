import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProductManager from './pages/ProductManager';
import StockIn from './pages/StockIn';
import Billing from './pages/Billing';
import Activities from './pages/Activities';
import Layout from './components/Layout';

const ProtectedRoute = ({ children }) => {
    const isAuth = localStorage.getItem('isAuth') === 'true';
    return isAuth ? children : <Navigate to="/login" />;
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route path="/" element={
                    <ProtectedRoute>
                        <Layout />
                    </ProtectedRoute>
                }>
                    <Route index element={<Navigate to="/dashboard" />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="products" element={<ProductManager />} />
                    <Route path="stock-in" element={<StockIn />} />
                    <Route path="billing" element={<Billing />} />
                    <Route path="activities" element={<Activities />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
