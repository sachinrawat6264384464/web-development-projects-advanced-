import React, { useContext } from 'react';
import {
    Heart,
    Calendar,
    BookOpen,
    DollarSign,
    TrendingUp,
    FileText,
    Clock,
    ChevronRight,
    Download
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const ParentDashboard = () => {
    const { user } = useContext(AuthContext);

    const childPerformance = [
        { subject: 'Mathematics', score: 'A+', attendance: '98%', trend: 'up' },
        { subject: 'Science', score: 'A', attendance: '95%', trend: 'stable' },
        { subject: 'English', score: 'B+', attendance: '100%', trend: 'up' },
    ];

    return (
        <div className="space-y-8 animate-fade-in pb-10">
            {/* Header Widget */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-pink-600 text-white flex items-center justify-center font-black text-3xl shadow-xl shadow-pink-100">
                        {user?.username?.[0]?.toUpperCase()}
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-slate-800 tracking-tight lowercase first-letter:uppercase">Namaste, {user?.username}</h1>
                        <p className="text-slate-500 font-bold flex items-center gap-2">
                            <span className="bg-pink-50 text-pink-600 px-2 py-0.5 rounded text-xs uppercase tracking-widest font-black">Parent Account</span>
                            • Parent of Alex Sharma (10-A)
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="text-center bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Child Attendance</p>
                        <p className="text-xl font-black text-slate-800">97.6%</p>
                    </div>
                    <div className="text-center bg-pink-600 px-6 py-3 rounded-2xl shadow-lg shadow-pink-100">
                        <p className="text-[10px] font-black text-pink-200 uppercase tracking-widest">Fees Status</p>
                        <p className="text-xl font-black text-white text-center">Paid</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Progress & Performance */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8 px-2">
                            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                                <TrendingUp className="text-primary-600" /> ACADEMIC PROGRESS
                            </h2>
                            <button className="text-[10px] font-black text-primary-600 uppercase tracking-widest hover:underline">Download Report Card</button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                                        <th className="px-4 pb-4">Subject</th>
                                        <th className="px-4 pb-4">Latest Grade</th>
                                        <th className="px-4 pb-4">Attendance</th>
                                        <th className="px-4 pb-4 text-right">Trend</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {childPerformance.map((item) => (
                                        <tr key={item.subject} className="group hover:bg-slate-50 transition-colors">
                                            <td className="px-4 py-5 font-black text-slate-800 uppercase tracking-tight">{item.subject}</td>
                                            <td className="px-4 py-5">
                                                <span className="px-3 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-black">
                                                    {item.score}
                                                </span>
                                            </td>
                                            <td className="px-4 py-5 text-sm font-bold text-slate-500 uppercase">{item.attendance}</td>
                                            <td className="px-4 py-5 text-right">
                                                <span className={`inline-flex items-center gap-1 text-[10px] font-black uppercase ${item.trend === 'up' ? 'text-green-500' : 'text-blue-500'}`}>
                                                    {item.trend === 'up' ? 'Improving' : 'Stable'}
                                                    <ChevronRight size={12} className={item.trend === 'up' ? '-rotate-45' : ''} />
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-gradient-to-br from-primary-600 to-indigo-700 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden group">
                            <div className="absolute right-0 bottom-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                <DollarSign size={80} />
                            </div>
                            <h3 className="text-[10px] font-black text-primary-200 uppercase tracking-[3px] mb-2">Pending Fees</h3>
                            <p className="text-4xl font-black mb-6">₹0.00</p>
                            <button className="w-full py-4 bg-white/20 backdrop-blur-md rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/30 transition-all border border-white/20">
                                View Transaction History
                            </button>
                        </div>

                        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between">
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Calendar size={14} className="text-primary-500" /> Next PTA Meeting
                                </p>
                                <h3 className="text-2xl font-black text-slate-800">Jan 15, 2026</h3>
                                <p className="text-sm font-medium text-slate-500 mt-2">Annual Sports Day Planning & Discussion</p>
                            </div>
                            <p className="text-[10px] font-black text-slate-400 mt-4 uppercase tracking-widest flex items-center gap-1">
                                <Clock size={12} /> Starts at 10:30 AM
                            </p>
                        </div>
                    </div>
                </div>

                {/* Remarks & Docs */}
                <div className="space-y-8">
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <h2 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2 uppercase tracking-tight">
                            <Heart className="text-pink-500" size={20} /> TEACHER REMARKS
                        </h2>
                        <div className="space-y-6">
                            {[
                                { remark: "Alex is showing great improvement in geometry. Highly participation in class.", by: "Mr. Johnson (Math)" },
                                { remark: "Needs to focus more on lab safety procedures during experiments.", by: "Ms. Davis (Science)" },
                            ].map((rem, i) => (
                                <div key={i} className="relative pl-6 border-l-2 border-pink-100">
                                    <p className="text-sm text-slate-600 font-medium leading-relaxed italic">"{rem.remark}"</p>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3">— {rem.by}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                            <FileText size={40} />
                        </div>
                        <h3 className="text-lg font-black mb-6 uppercase tracking-tight flex items-center gap-2">
                            <FileText size={20} className="text-primary-500" /> DOCUMENTS
                        </h3>
                        <div className="space-y-4">
                            {['Quarterly_Rank.pdf', 'Lab_Report_10A.pdf'].map((doc, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all cursor-pointer group/item">
                                    <span className="text-xs font-bold text-slate-300 group-hover/item:text-white">{doc}</span>
                                    <Download size={16} className="text-primary-500 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ParentDashboard;
