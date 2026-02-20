import React, { useContext } from 'react';
import {
    ClipboardCheck,
    BookOpen,
    Clock,
    ChevronRight,
    Users,
    Calendar,
    Bell,
    CheckCircle2
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const TeacherDashboard = () => {
    const { user } = useContext(AuthContext);

    const upcomingClasses = [
        { id: 1, time: '09:00 AM', subject: 'Mathematics', class: '10-A', room: 'R-102' },
        { id: 2, time: '11:30 AM', subject: 'Physics', class: '12-B', room: 'R-405' },
        { id: 3, time: '02:00 PM', subject: 'Algebra', class: '10-C', room: 'R-102' },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header Widget */}
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-primary-600 text-white flex items-center justify-center font-black text-3xl shadow-xl shadow-primary-200">
                        {user?.username?.[0]?.toUpperCase()}
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-slate-800 tracking-tight lowercase first-letter:uppercase">Hello, {user?.username}</h1>
                        <p className="text-slate-500 font-bold flex items-center gap-2">
                            <span className="bg-primary-50 text-primary-600 px-2 py-0.5 rounded text-xs uppercase tracking-widest font-black">Teacher ID: T-2025-09</span>
                            • Senior Mathematics Faculty
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="text-center bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Classes Today</p>
                        <p className="text-xl font-black text-slate-800">4</p>
                    </div>
                    <div className="text-center bg-primary-600 px-6 py-3 rounded-2xl shadow-lg shadow-primary-100 uppercase tracking-widest">
                        <p className="text-[10px] font-black text-primary-200">Work Hours</p>
                        <p className="text-xl font-black text-white text-center">6.5h</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Quick Actions Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <button className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group text-left">
                            <div className="bg-primary-50 w-16 h-16 rounded-2xl flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all mb-6">
                                <ClipboardCheck size={32} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 mb-2">Mark Attendance</h3>
                            <p className="text-slate-500 font-medium">Record attendance for Class 10-A students for the current session.</p>
                            <div className="mt-6 flex items-center gap-1 text-xs font-black text-primary-600 uppercase tracking-widest">
                                Start Session <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </button>

                        <button className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group text-left">
                            <div className="bg-purple-50 w-16 h-16 rounded-2xl flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all mb-6">
                                <BookOpen size={32} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 mb-2">Assign Homework</h3>
                            <p className="text-slate-500 font-medium">Upload new assignments and study materials for Mathematics.</p>
                            <div className="mt-6 flex items-center gap-1 text-xs font-black text-purple-600 uppercase tracking-widest">
                                Upload Now <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </button>
                    </div>

                    {/* Performance Ranking */}
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
                                <Users className="text-primary-600" /> CLASS PERFORMANCE
                            </h2>
                            <button className="text-xs font-black text-primary-600 uppercase tracking-widest hover:underline">View All</button>
                        </div>

                        <div className="space-y-4">
                            {[
                                { name: 'Class 10-A', rate: 88, status: 'On Track' },
                                { name: 'Class 12-B', rate: 76, status: 'Needs Focus' },
                                { name: 'Class 10-C', rate: 92, status: 'Excellent' },
                            ].map((item, i) => (
                                <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-transparent hover:border-slate-100 hover:bg-white transition-all group">
                                    <div className="flex justify-between items-end mb-3">
                                        <div>
                                            <h4 className="font-black text-slate-800 uppercase tracking-tight">{item.name}</h4>
                                            <p className={`text-[10px] font-black uppercase tracking-widest ${item.rate > 80 ? 'text-green-500' : 'text-orange-500'}`}>
                                                {item.status}
                                            </p>
                                        </div>
                                        <span className="text-lg font-black text-slate-800">{item.rate}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-1000 ${item.rate > 80 ? 'bg-green-500' : 'bg-primary-500'}`}
                                            style={{ width: `${item.rate}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Widgets */}
                <div className="space-y-8">
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <h2 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                            <Calendar className="text-primary-500" size={20} /> TODAY'S SCHEDULE
                        </h2>
                        <div className="space-y-6">
                            {upcomingClasses.map((item) => (
                                <div key={item.id} className="relative pl-6 border-l-2 border-primary-100 group cursor-pointer">
                                    <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-primary-500 group-hover:scale-125 transition-transform shadow-lg shadow-primary-200" />
                                    <p className="text-[10px] font-black text-primary-500 uppercase tracking-widest">{item.time}</p>
                                    <p className="font-black text-slate-800 text-sm group-hover:text-primary-600 transition-colors uppercase tracking-tight mt-1">{item.subject}</p>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{item.class} • {item.room}</p>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-8 py-4 bg-slate-50 text-slate-600 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-primary-600 hover:text-white transition-all shadow-sm">
                            Full Timetable
                        </button>
                    </div>

                    <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Bell className="w-24 h-24" />
                        </div>
                        <h3 className="text-xl font-black mb-4 flex items-center gap-2 relative z-10">
                            <Bell className="text-primary-500" size={20} /> NOTICES
                        </h3>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium relative z-10">
                            Teacher's council meeting today at 4:30 PM in Hall A. Attendance is required for session planning.
                        </p>
                        <button className="flex items-center gap-2 text-xs font-black text-primary-500 uppercase tracking-widest hover:text-primary-400 transition-colors relative z-10">
                            Acknowledge & Close <CheckCircle2 size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
