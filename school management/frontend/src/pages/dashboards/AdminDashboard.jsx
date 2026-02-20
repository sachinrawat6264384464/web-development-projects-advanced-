import React, { useState, useContext } from 'react';
import {
    Users,
    UserPlus,
    Settings,
    Search,
    Filter,
    Download,
    MoreVertical,
    ShieldCheck,
    TrendingUp,
    Activity
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const AdminDashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('ALL');
    const { user } = useContext(AuthContext);

    const stats = [
        { label: 'Total Students', value: '2,405', icon: Users, color: 'bg-blue-600', trend: '+12%' },
        { label: 'Active Teachers', value: '142', icon: ShieldCheck, color: 'bg-purple-600', trend: '+2%' },
        { label: 'System Health', value: '99.9%', icon: Activity, color: 'bg-green-600', trend: 'Stable' },
        { label: 'New Admits', value: '45', icon: TrendingUp, color: 'bg-orange-600', trend: '+15%' },
    ];

    const recentUsers = [
        { id: 1, name: 'Rahul Verma', role: 'STUDENT', class: '10-A', date: '2025-12-30', status: 'Active' },
        { id: 2, name: 'Sita Ram', role: 'TEACHER', subject: 'Math', date: '2025-12-28', status: 'Active' },
        { id: 3, name: 'Amit Singh', role: 'PARENT', child: 'Rahul Verma', date: '2025-12-25', status: 'Pending' },
    ];

    return (
        <div className="space-y-8 animate-fade-in pb-10">
            {/* Header Widget */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black text-3xl shadow-xl shadow-slate-200">
                        {user?.username?.[0]?.toUpperCase()}
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-slate-800 tracking-tight lowercase first-letter:uppercase">Control Center, {user?.username}</h1>
                        <p className="text-slate-500 font-bold flex items-center gap-2 uppercase tracking-widest text-[10px]">
                            <span className="bg-slate-900 text-white px-2 py-0.5 rounded">SYSTEM SUPERUSER</span>
                            • ID: ADMIN-2025-X
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <button className="bg-primary-600 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary-700 transition-all shadow-lg shadow-primary-100 flex items-center gap-2">
                        <UserPlus size={16} /> NEW REGISTRATION
                    </button>
                    <button className="bg-slate-50 text-slate-600 p-3 rounded-2xl border border-slate-200 hover:bg-white hover:shadow-md transition-all">
                        <Settings size={20} />
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
                        <div className={`absolute -right-4 -bottom-4 w-24 h-24 ${stat.color} opacity-5 rounded-full group-hover:scale-150 transition-transform`} />
                        <div className="flex items-start justify-between mb-4">
                            <div className={`${stat.color} p-3 rounded-2xl text-white shadow-lg`}>
                                <stat.icon size={24} />
                            </div>
                            <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full ${stat.trend.includes('+') ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                                {stat.trend}
                            </span>
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-1">{stat.label}</p>
                        <h3 className="text-3xl font-black text-slate-800">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* User Management Section */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
                    <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight flex items-center gap-2">
                        <Users className="text-primary-600" /> RECENT ACTIVITY
                    </h2>
                    <div className="flex flex-wrap gap-4 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search by ID or Name..."
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm font-bold focus:bg-white focus:border-primary-500 outline-none transition-all placeholder:text-slate-400"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100">
                            {['ALL', 'STUDENT', 'TEACHER'].map((role) => (
                                <button
                                    key={role}
                                    className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${roleFilter === role ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                                        }`}
                                    onClick={() => setRoleFilter(role)}
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary-600 px-2">
                            <Download size={14} /> EXPORT
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">User Identity</th>
                                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">Primary Role</th>
                                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">Reg. Date</th>
                                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">Account Status</th>
                                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[2px]">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {recentUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center font-black group-hover:bg-primary-100 group-hover:text-primary-600 transition-colors">
                                                {user.name[0]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-slate-800">{user.name}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">ID: REG-2025-0{user.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest ${user.role === 'TEACHER' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5">
                                        <p className="text-sm font-bold text-slate-600">{user.date}</p>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-orange-500'}`} />
                                            <p className="text-xs font-black text-slate-700 uppercase tracking-widest">{user.status}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <button className="p-2 text-slate-300 hover:text-slate-600 hover:bg-white rounded-lg transition-all border border-transparent hover:border-slate-100">
                                            <MoreVertical size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
