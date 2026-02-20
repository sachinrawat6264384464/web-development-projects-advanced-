import React, { useContext } from 'react';
import {
    Trophy,
    Calendar,
    BookOpen,
    Clock,
    ExternalLink,
    ClipboardList,
    AlertCircle,
    CheckCircle2,
    Download,
    FileText,
    History,
    FileCheck
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const StudentDashboard = () => {
    const { user } = useContext(AuthContext);

    const assignments = [
        { id: 1, title: 'Calculus Assignment', subject: 'Math', due: 'Tomorrow', status: 'Pending' },
        { id: 2, title: 'Quantum Physics Report', subject: 'Physics', due: '3 Jan', status: 'Submitted' },
    ];

    const attendanceRecord = [
        { month: 'Oct', percentage: 95 },
        { month: 'Nov', percentage: 88 },
        { month: 'Dec', percentage: 92 },
    ];

    const syllabusData = [
        { subject: 'Applied Mathematics', progress: 85, color: 'bg-blue-600' },
        { subject: 'Engineering Physics', progress: 60, color: 'bg-rose-600' },
        { subject: 'Programming in C', progress: 95, color: 'bg-emerald-600' },
    ];

    return (
        <div className="space-y-8 animate-fade-in font-sans">
            {/* Header Widget */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-blue-900 text-white flex items-center justify-center font-black text-3xl shadow-xl shadow-blue-100">
                        {user?.username?.[0]?.toUpperCase() || 'S'}
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-slate-800 tracking-tight leading-none uppercase">Student Console</h1>
                        <p className="text-slate-500 font-bold flex items-center gap-2 mt-1">
                            <span className="bg-blue-50 text-blue-900 px-2 py-0.5 rounded text-xs uppercase tracking-widest font-black">{user?.username || 'Student User'}</span>
                            • <span className="text-xs uppercase tracking-widest text-slate-400">ENROLL: {user?.id || '202500192'}</span>
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="text-center bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Rank</p>
                        <p className="text-xl font-black text-slate-800">#12</p>
                    </div>
                    <div className="text-center bg-blue-900 px-6 py-3 rounded-2xl shadow-lg shadow-blue-100">
                        <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest">CGPA</p>
                        <p className="text-xl font-black text-white text-center">8.8</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Stats Area */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Exam Status & Result Quick View */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Exam Form Status */}
                        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 font-black flex flex-col items-end">
                                <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full uppercase">Submitted</span>
                            </div>
                            <h2 className="text-sm font-black text-slate-400 uppercase tracking-[2px] mb-4">Exam Form Status</h2>
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-50 text-blue-900 rounded-2xl">
                                    <FileCheck size={28} />
                                </div>
                                <div>
                                    <p className="text-lg font-black text-slate-800 uppercase leading-none">WINTER 2025</p>
                                    <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">Fee Paid: ₹1,540.00</p>
                                </div>
                            </div>
                            <button className="w-full mt-6 py-3 bg-slate-100 hover:bg-blue-900 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest rounded-xl">
                                Download Receipt
                            </button>
                        </div>

                        {/* Recent Result */}
                        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                            <h2 className="text-sm font-black text-slate-400 uppercase tracking-[2px] mb-4">Latest Result</h2>
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-lg font-black text-slate-800 uppercase leading-none">Sem-III</p>
                                    <p className="text-[10px] font-bold text-emerald-600 uppercase">Status: PASS</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-black text-blue-900 leading-none">9.2</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">SGPA</p>
                                </div>
                            </div>
                            <button className="w-full mt-6 py-3 border-2 border-slate-100 hover:border-blue-900 transition-all text-[10px] font-black uppercase tracking-widest rounded-xl text-blue-900">
                                Full Marksheet
                            </button>
                        </div>
                    </div>

                    {/* Attendance Visualization */}
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2 uppercase tracking-tighter">
                                <ClipboardList className="text-blue-900" /> Attendance History
                            </h2>
                            <button className="text-xs font-black text-blue-900 uppercase tracking-widest hover:underline">Full Analytics</button>
                        </div>

                        <div className="flex gap-4 items-end h-48 px-4">
                            {attendanceRecord.map((item) => (
                                <div key={item.month} className="flex-1 flex flex-col items-center gap-3 group">
                                    <div className="w-full bg-slate-50 rounded-xl relative overflow-hidden h-full border border-slate-100">
                                        <div
                                            className="absolute bottom-0 left-0 right-0 bg-blue-900 group-hover:bg-rose-600 transition-all rounded-t-lg"
                                            style={{ height: `${item.percentage}%` }}
                                        />
                                        <span className="absolute inset-x-0 bottom-4 flex items-center justify-center text-[10px] font-black text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                            {item.percentage}%
                                        </span>
                                    </div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.month}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Syllabus Progress */}
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <h2 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2 uppercase tracking-tighter">
                            <BookOpen className="text-blue-900" /> Syllabus Coverage
                        </h2>
                        <div className="space-y-6">
                            {syllabusData.map((item) => (
                                <div key={item.subject} className="space-y-2">
                                    <div className="flex justify-between text-[11px] font-black uppercase tracking-tight text-slate-600">
                                        <span>{item.subject}</span>
                                        <span className="text-blue-900">{item.progress}%</span>
                                    </div>
                                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-100 p-0.5">
                                        <div
                                            className={`h-full rounded-full ${item.color} transition-all duration-1000`}
                                            style={{ width: `${item.progress}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Mini Widgets */}
                <div className="space-y-8">
                    <div className="bg-blue-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden group border-b-8 border-rose-600">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                            <Trophy className="w-24 h-24" />
                        </div>
                        <h3 className="text-xl font-black mb-6 flex items-center gap-2 uppercase tracking-tighter">
                            <Trophy className="text-rose-400" size={24} /> Recent Badges
                        </h3>
                        <div className="space-y-4">
                            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 group/item hover:bg-white/10 transition-all">
                                <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center font-black">100</div>
                                <div>
                                    <p className="text-[10px] font-black text-rose-300 uppercase tracking-widest">Attendance Pro</p>
                                    <p className="font-bold text-xs">Zero Absentees - Nov</p>
                                </div>
                            </div>
                            <div className="p-4 bg-white/5 mt-4 border border-white/10 rounded-2xl flex items-center gap-4 opacity-40">
                                <div className="w-10 h-10 bg-slate-600 rounded-xl flex items-center justify-center text-xs font-black uppercase">TOP</div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Merit List</p>
                                    <p className="font-bold text-xs">Locked - Finals</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <h2 className="text-sm font-black text-slate-400 mb-6 flex items-center gap-2 uppercase tracking-[2px]">
                            <Download className="text-blue-900" size={16} /> Downloads
                        </h2>
                        <div className="space-y-3">
                            {[
                                { title: 'Semester Old Papers', size: '12.4 MB', type: 'ZIP' },
                                { title: 'Current Time Table', size: '1.2 MB', type: 'PDF' },
                                { title: 'Practical Lab Manual', size: '4.8 MB', type: 'PDF' },
                            ].map((doc, i) => (
                                <button key={i} className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-blue-50 transition-colors rounded-2xl group">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-white p-2 rounded-lg text-slate-400 group-hover:text-blue-900">
                                            <FileText size={18} />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-xs font-black text-slate-700 uppercase tracking-tight">{doc.title}</p>
                                            <p className="text-[10px] font-bold text-slate-400">{doc.size} • {doc.type}</p>
                                        </div>
                                    </div>
                                    <Download size={14} className="text-slate-300" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100">
                        <h3 className="text-rose-700 font-black text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                            <AlertCircle size={14} /> Attention
                        </h3>
                        <p className="text-[11px] font-bold text-rose-600 uppercase leading-relaxed">
                            Affiliation Submission deadline is approaching. Please ensure all documents are verified by the HOD.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
