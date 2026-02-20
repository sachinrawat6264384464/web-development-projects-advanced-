import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Coins, Tag, Receipt, Users, LogOut, Menu, X } from 'lucide-react';
import clsx from 'clsx';

const Layout = () => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Coins, label: 'Daily Rates', path: '/rates' },
        { icon: Tag, label: 'Inventory', path: '/inventory' },
        { icon: Receipt, label: 'Billing', path: '/billing' },
        { icon: Users, label: 'Customers', path: '/customers' },
    ];

    const NavContent = () => (
        <>
            <div className="p-6 border-b border-primary-900 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-serif text-primary-300 font-bold tracking-wide">JewelPOS</h1>
                    <p className="text-xs text-primary-400 mt-1 uppercase tracking-widest">Premium Management</p>
                </div>
                {/* Close button for mobile only */}
                <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="md:hidden text-primary-400 hover:text-white"
                >
                    <X size={24} />
                </button>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={clsx(
                                "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                                isActive
                                    ? "bg-primary-800 text-white shadow-md border-l-4 border-primary-400"
                                    : "text-primary-200 hover:bg-primary-900 hover:text-white"
                            )}
                        >
                            <Icon size={20} className={clsx(isActive ? "text-primary-300" : "text-primary-400 group-hover:text-primary-300")} />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-primary-900">
                <button className="flex items-center space-x-3 px-4 py-3 w-full text-primary-300 hover:bg-primary-900 rounded-lg transition-colors">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
                <div className="mt-4 text-xs text-primary-500 text-center">
                    v1.0.0 &copy; 2024
                </div>
            </div>
        </>
    );

    return (
        <div className="flex h-screen bg-neutral-50 font-sans overflow-hidden">
            {/* Desktop Sidebar (hidden on mobile) */}
            <aside className="hidden md:flex w-64 bg-primary-950 text-white flex-col shadow-2xl z-20">
                <NavContent />
            </aside>

            {/* Mobile Sidebar (Overlay) */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-50 md:hidden flex">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setIsMobileMenuOpen(false)}
                    ></div>

                    {/* Drawer */}
                    <aside className="relative w-64 bg-primary-950 text-white flex flex-col shadow-2xl h-full animate-in slide-in-from-left duration-300">
                        <NavContent />
                    </aside>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0">
                <header className="bg-white shadow-sm border-b border-neutral-200 sticky top-0 z-10">
                    <div className="px-4 md:px-8 py-4 flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                            {/* Hamburger Toggle */}
                            <button
                                onClick={() => setIsMobileMenuOpen(true)}
                                className="md:hidden text-neutral-600 hover:text-primary-600 p-1"
                            >
                                <Menu size={24} />
                            </button>
                            <h2 className="text-xl font-serif text-neutral-800 truncate">
                                {navItems.find(i => i.path === location.pathname)?.label || 'Dashboard'}
                            </h2>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium text-neutral-900">Admin User</p>
                                <p className="text-xs text-neutral-500">Owner</p>
                            </div>
                            <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold border border-primary-200">
                                AU
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-4 md:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
