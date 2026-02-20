import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Shirt, PlusCircle, Receipt, Activity } from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();

    const links = [
        { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/products', label: 'Products & Sizes', icon: Shirt },
        { path: '/stock-in', label: 'Stock In', icon: PlusCircle },
        { path: '/billing', label: 'Billing', icon: Receipt },
        { path: '/activities', label: 'Activities', icon: Activity },
    ];

    return (
        <div className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 overflow-y-auto">
            <div className="p-6 border-b border-slate-700">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                    SAMS
                </h1>
                <p className="text-xs text-slate-400 mt-1">Stock & Billing Manager</p>
            </div>

            <nav className="mt-6 px-4">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;

                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${isActive
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <Icon size={20} />
                            <span className="font-medium">{link.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
};

export default Sidebar;
