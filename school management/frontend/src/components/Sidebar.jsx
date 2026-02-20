import React, { useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    BookOpen,
    ClipboardList,
    FileText,
    CreditCard,
    LogOut,
    UserCircle,
    Home
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);

    const menuItems = {
        ADMIN: [
            { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
            { name: 'User Management', icon: Users, path: '/admin/users' },
            { name: 'System Logs', icon: FileText, path: '/admin/logs' },
        ],
        TEACHER: [
            { name: 'Dashboard', icon: LayoutDashboard, path: '/teacher' },
            { name: 'Mark Attendance', icon: ClipboardList, path: '/teacher/attendance' },
            { name: 'Homework', icon: BookOpen, path: '/teacher/homework' },
        ],
        STUDENT: [
            { name: 'Dashboard', icon: LayoutDashboard, path: '/student' },
            { name: 'Attendance Record', icon: ClipboardList, path: '/student/attendance' },
            { name: 'My Assignments', icon: BookOpen, path: '/student/homework' },
            { name: 'Fee Status', icon: CreditCard, path: '/student/fees' },
        ],
        PARENT: [
            { name: 'Child Overview', icon: LayoutDashboard, path: '/parent' },
            { name: 'Academic Progress', icon: FileText, path: '/parent/progress' },
            { name: 'Online Payments', icon: CreditCard, path: '/parent/fees' },
        ],
    };

    const currentItems = menuItems[user?.role] || [];

    return (
        <div className="w-64 h-screen bg-white shadow-2xl flex flex-col fixed left-0 top-0 z-50 border-r border-slate-100">
            <div className="p-6 border-b border-slate-50">
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="bg-primary-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-primary-200">
                        <BookOpen className="text-white w-6 h-6" />
                    </div>
                    <h1 className="text-xl font-black text-slate-800 tracking-tight">EDUSMART</h1>
                </Link>
            </div>

            <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto mt-4">
                <Link
                    to="/"
                    className="flex items-center gap-3 p-3 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-primary-600 transition-all font-bold text-sm"
                >
                    <Home className="w-5 h-5" />
                    Landing Page
                </Link>

                <div className="pt-4 pb-2 px-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Navigation</span>
                </div>

                {currentItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 p-3 rounded-xl transition-all duration-200 text-sm font-bold ${isActive
                                ? 'bg-primary-50 text-primary-600 shadow-sm shadow-primary-100'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-primary-500'
                            }`
                        }
                    >
                        <item.icon className="w-5 h-5 flex-shrink-0" />
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-slate-50 bg-slate-50/50">
                <div className="flex items-center gap-3 p-3 mb-4 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center font-black shrink-0">
                        {user?.username?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-xs font-black text-slate-800 truncate">{user?.username}</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{user?.role}</p>
                    </div>
                </div>
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 rounded-xl transition-all font-black text-xs uppercase tracking-widest group"
                >
                    <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    Sign Out
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
