import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import {
    BookOpen,
    GraduationCap,
    Users,
    Newspaper,
    ArrowRight,
    Phone,
    Mail,
    MapPin,
    ExternalLink,
    ChevronRight,
    ClipboardList,
    ShieldCheck,
    Search,
    Loader2,
    X,
    Bell,
    Calendar,
    FileText,
    Monitor,
    Award
} from 'lucide-react';

const LandingPage = () => {
    const [searchRolling, setSearchRolling] = useState('');
    const [searchResult, setSearchResult] = useState(null);
    const [isSearching, setIsSearching] = useState(false);
    const [showAlerts, setShowAlerts] = useState(false);

    useEffect(() => {
        // Show alerts modal on load
        const timer = setTimeout(() => setShowAlerts(true), 1000);
        return () => clearTimeout(timer);
    }, []);

    const handleQuickCheck = (e) => {
        e.preventDefault();
        setIsSearching(true);
        setTimeout(() => {
            setSearchResult({
                name: "Abhishek Sharma",
                attendance: "94.5%",
                status: "Exemplary",
                lastMarked: "Dec 30, 2025"
            });
            setIsSearching(false);
        }, 1500);
    };

    const notices = [
        { id: 1, title: "Correction Letter For the Year 2025-26", date: "Dec 30, 2025" },
        { id: 2, title: "Exam Form lines are open for Diploma Engineering Examinations Dec-2025", date: "Dec 28, 2025" },
        { id: 3, title: "Enrollment data of Diploma Engineering candidates admitted in 2025 are available on college portal", date: "Dec 25, 2025" },
        { id: 4, title: "Revised Timetable of Diploma Engineering Dec-2025 Exams", date: "Dec 20, 2025" },
    ];

    const importantServices = [
        { title: "AICTE Based OCBC 2023 curriculum", icon: BookOpen, color: "bg-orange-400", href: "#" },
        { title: "Academic Calender", icon: Calendar, color: "bg-lime-500", href: "#" },
        { title: "Student Portal Registration", icon: Users, color: "bg-sky-400", href: "/login" },
        { title: "Time Table", icon: ClipboardList, color: "bg-amber-600", href: "#" },
        { title: "Video Lecture", icon: Monitor, color: "bg-lime-600", href: "#" },
        { title: "Academic Record Verification", icon: ShieldCheck, color: "bg-blue-400", href: "#" },
        { title: "Result", icon: Award, color: "bg-orange-500", href: "#" },
    ];

    return (
        <div className="min-h-screen bg-white font-sans text-slate-900">
            {/* Top Bar */}
            <div className="bg-indigo-700 text-white py-1 px-4 text-[11px] font-bold flex justify-between items-center whitespace-nowrap">
                <div className="flex gap-4">
                    <a href="#" className="hover:underline">Skip to Main Content</a>
                    <a href="#" className="hover:underline">Screen Reader</a>
                    <div className="flex gap-1 border-l border-white/20 pl-4">
                        <span>A-</span> <span>A</span> <span>A+</span>
                    </div>
                </div>
                <div className="flex gap-4 uppercase">
                    <a href="#" className="hover:underline">Reach Us</a>
                    <span className="opacity-30">|</span>
                    <a href="#" className="hover:underline">Site Map</a>
                </div>
            </div>

            {/* Institutional Header */}
            <header className="bg-white border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center p-2 shadow-lg">
                            <GraduationCap className="text-white w-12 h-12" />
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-indigo-900 tracking-tight leading-none uppercase">EXEMPLAR POLYTECHNIC INSTITUTE</h1>
                            <p className="text-slate-500 text-xs font-bold mt-1 uppercase tracking-wider">(Excellence in Technical Education & Innovation)</p>
                            <h2 className="text-xl md:text-2xl font-black text-cyan-600 mt-1 uppercase">Academic Wing</h2>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Education Hub, Innovation Square, MP-462001</p>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-3">
                        <Link to="/login" className="bg-indigo-600 text-white px-5 py-2 rounded-xl hover:bg-cyan-600 transition-all text-xs font-black uppercase shadow-lg shadow-indigo-200">Student Login</Link>
                        <Link to="/login" className="bg-white text-indigo-900 border-2 border-indigo-100 px-5 py-2 rounded-xl hover:bg-slate-50 transition-all text-xs font-black uppercase">Institute Login</Link>
                        <Link to="/login" className="bg-white text-indigo-900 border-2 border-indigo-100 px-5 py-2 rounded-xl hover:bg-slate-50 transition-all text-xs font-black uppercase">Employer Login</Link>
                    </div>
                </div>
            </header>

            {/* Main Navigation */}
            <nav className="bg-indigo-900 sticky top-0 z-50 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-x-6 gap-y-2 py-3 text-xs md:text-[13px] font-bold text-white items-center">
                    <Link to="/" className="bg-white/10 px-4 py-1.5 rounded-lg hover:bg-white/20 transition-all">Home</Link>
                    {[
                        "About Us", "Academics", "Institutions", "Student Life",
                        "Curriculum", "Faculty Polytechnic", "Placement Cell", "Contact Us", "Login"
                    ].map((item) => (
                        <Link
                            key={item}
                            to={item === "Login" ? "/login" : "#"}
                            onClick={(e) => {
                                if (item !== "Login") {
                                    e.preventDefault();
                                    const id = item.toLowerCase().replace(/\s+/g, '-');
                                    const element = document.getElementById(id);
                                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                            className="hover:text-cyan-400 transition-colors uppercase tracking-wider"
                        >
                            {item}
                        </Link>
                    ))}
                </div>
            </nav>

            {/* Hero & Quick Services (Grid) */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Main Banner */}
                    <div id="about-us" className="lg:col-span-3">
                        <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                            <img src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Campus" className="w-full h-full object-cover" />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-indigo-900/90 to-transparent p-10 h-1/2 flex items-end">
                                <div>
                                    <h3 className="text-3xl font-black text-white uppercase tracking-tight">Excellence in Technical Education</h3>
                                    <p className="text-indigo-100 font-bold mt-2 uppercase tracking-widest text-sm">Empowering the youth through innovative skills.</p>
                                </div>
                            </div>
                        </div>

                        {/* Scrolling Content Grid */}
                        <div id="student-life" className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                            {/* Important Notices */}
                            <div id="academics" className="bg-slate-50 rounded-2xl border-t-8 border-indigo-900 overflow-hidden shadow-sm">
                                <div id="faculty-polytechnic" className="bg-indigo-900 p-4 text-white font-black uppercase tracking-widest text-sm flex items-center justify-between">
                                    <span>Important Notices</span>
                                    <Bell size={16} />
                                </div>
                                <div className="p-4 h-64 overflow-y-auto space-y-4">
                                    {notices.map((n) => (
                                        <div key={n.id} className="border-b border-slate-200 pb-3 group cursor-pointer">
                                            <p className="text-cyan-600 font-bold text-xs uppercase leading-snug group-hover:underline">"{n.title}"</p>
                                            <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-widest">{n.date}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Student Service */}
                            <div className="bg-slate-50 rounded-2xl border-t-8 border-blue-900 overflow-hidden shadow-sm">
                                <div id="placement-cell" className="bg-indigo-900 p-4 text-white font-black uppercase tracking-widest text-sm">
                                    Student Service
                                </div>
                                <div className="p-4 h-64 overflow-y-auto">
                                    <ul className="space-y-3">
                                        {["Time Table", "Academic Calendar", "Download Forms", "Portal Account Registration", "Verification Form"].map((s, i) => (
                                            <li key={i} className="border-b border-slate-200 pb-2">
                                                <a href="#" className="text-indigo-900 font-bold text-xs hover:text-cyan-600 uppercase transition-colors">{s}</a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar: Important Services */}
                    <div id="institutions" className="space-y-4 lg:col-span-1">
                        <div className="bg-indigo-900 p-4 text-white font-black uppercase tracking-widest text-sm text-center rounded-xl">
                            Important Services
                        </div>
                        <div className="flex flex-col gap-2">
                            {importantServices.map((service, i) => (
                                <a key={i} href={service.href} className={`${service.color} text-white p-4 rounded-xl flex items-center gap-4 hover:scale-[1.02] transition-all text-left shadow-lg group`}>
                                    <div className="bg-white/20 p-2 rounded-lg group-hover:bg-white/40 transition-colors">
                                        <service.icon size={20} />
                                    </div>
                                    <span className="text-xs font-black uppercase tracking-tight leading-tight">{service.title}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            {/* Quick Attendance Check (Bottom Interactive) */}
            <section id="curriculum" className="bg-indigo-900 mt-20 py-20">
                <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
                    <h2 className="text-4xl font-black text-white tracking-tight uppercase">Quick Enrollment Check</h2>
                    <form onSubmit={handleQuickCheck} className="flex flex-col sm:flex-row gap-4 bg-white/5 p-4 rounded-3xl backdrop-blur-md border border-white/10">
                        <input
                            type="text"
                            required
                            placeholder="Enter Enrollment ID..."
                            className="flex-1 bg-white px-8 py-5 rounded-2xl outline-none font-bold text-slate-800"
                            value={searchRolling}
                            onChange={(e) => setSearchRolling(e.target.value)}
                        />
                        <button
                            type="submit"
                            disabled={isSearching}
                            className="bg-cyan-600 text-white px-12 py-5 rounded-2xl font-black uppercase hover:bg-cyan-700 transition-all flex items-center justify-center gap-2 shadow-xl"
                        >
                            {isSearching ? <Loader2 className="animate-spin" /> : 'Search Now'}
                        </button>
                    </form>

                    {searchResult && !isSearching && (
                        <div className="bg-white rounded-3xl p-8 shadow-2xl animate-fade-in text-left flex flex-col md:flex-row items-center gap-8">
                            <div className="w-24 h-24 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-900 font-black text-4xl">
                                {searchResult.attendance.charAt(0)}
                            </div>
                            <div className="flex-1 space-y-2">
                                <h4 className="text-2xl font-black text-slate-800 uppercase leading-none">{searchResult.name}</h4>
                                <div className="flex items-center gap-4">
                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-xs font-black uppercase">{searchResult.status}</span>
                                    <span className="text-slate-400 font-bold text-xs uppercase">Last Updated: {searchResult.lastMarked}</span>
                                </div>
                                <div className="mt-4">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                        <span>Attendance Percentage</span>
                                        <span>{searchResult.attendance}</span>
                                    </div>
                                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-indigo-600 rounded-full" style={{ width: searchResult.attendance }} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Quick Login Section (The "Form" user wanted back) */}
            <section id="login" className="max-w-7xl mx-auto px-4 py-20 border-t border-slate-100">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-4xl font-black text-indigo-900 tracking-tight uppercase">Access Your Portal</h2>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Select your role to sign in to the dashboard</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { role: "Student", desc: "Access result, attendance & fee", color: "bg-indigo-600" },
                        { role: "Institute", desc: "Manage students & academic records", color: "bg-cyan-600" },
                        { role: "Admin", desc: "System administration & control", color: "bg-slate-800" },
                    ].map((p, i) => (
                        <Link key={i} to="/login" className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-2 border-slate-50 group hover:-translate-y-2">
                            <div className={`w-16 h-16 ${p.color} text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                                <User className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-black text-slate-800 uppercase mb-2">{p.role} Portal</h3>
                            <p className="text-slate-500 font-bold text-sm uppercase leading-tight mb-8">{p.desc}</p>
                            <div className="flex items-center gap-2 text-indigo-600 font-black uppercase text-xs tracking-widest group-hover:gap-4 transition-all">
                                Open Login Form <ArrowRight size={16} />
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Alerts Modal (RGPV Image 2 Style) */}
            {showAlerts && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border-4 border-indigo-600 relative">
                        <div className="bg-indigo-600 px-6 py-4 flex justify-between items-center text-white">
                            <h3 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                                <Bell className="fill-white" /> Important Alerts
                            </h3>
                            <button onClick={() => setShowAlerts(false)} className="hover:rotate-90 transition-transform">
                                <X size={24} />
                            </button>
                        </div>
                        <div className="p-8 max-h-[70vh] overflow-y-auto">
                            <ul className="space-y-6">
                                {[
                                    { text: "Last Date for Submission of Affiliation Fees for Academic Year 2026-27 is 31 Dec 2025.", color: "text-rose-600" },
                                    { text: "Exam Form lines are open for Diploma Engineering Examinations Dec-2025.", color: "text-emerald-600" },
                                    { text: "Enrollment data of candidates admitted in 2025 available on portal. Instruct students for portal registration.", color: "text-blue-600" },
                                    { text: "Important instructions regarding exam form submission released. Check academic corner.", color: "text-rose-600" },
                                    { text: "Result of Diploma Pharmacy First Year Exam April 2025 has been Declared.", color: "text-amber-600" },
                                    { text: "Challenge Result of Diploma Engineering May 2025 all Semesters Declared.", color: "text-indigo-600" },
                                ].map((alert, i) => (
                                    <li key={i} className="flex gap-4 group">
                                        <div className="mt-1.5 w-2 h-2 rounded-full bg-rose-600 shrink-0 group-hover:scale-150 transition-transform" />
                                        <p className={`text-sm font-bold uppercase tracking-tight leading-relaxed ${alert.color}`}>
                                            {alert.text}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-10 flex justify-center">
                                <button
                                    onClick={() => setShowAlerts(false)}
                                    className="bg-indigo-900 text-white px-10 py-3 rounded-xl font-black uppercase tracking-widest hover:bg-cyan-600 transition-all shadow-lg"
                                >
                                    Close Alerts
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Google Map Section */}
            <section id="contact-us" className="max-w-7xl mx-auto px-4 py-20">
                <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-indigo-50">
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        <div className="md:col-span-2 h-[450px]">
                            <iframe
                                title="School Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117291.80218779!2d77.346853!3d23.2599333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c42edf4572e47%3A0x702b69aca663155f!2sBhopal%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1704020000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                        <div className="bg-indigo-900 p-10 text-white flex flex-col justify-center">
                            <h3 className="text-2xl font-black uppercase mb-6 tracking-tight">Visit Our Campus</h3>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <MapPin className="text-cyan-400 shrink-0" />
                                    <div>
                                        <p className="text-xs font-black uppercase text-cyan-400 tracking-widest mb-1">Address</p>
                                        <p className="text-sm font-bold text-indigo-100 italic">Education Hub, Innovation Square, MP-462001</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <Phone className="text-cyan-400 shrink-0" />
                                    <div>
                                        <p className="text-xs font-black uppercase text-cyan-400 tracking-widest mb-1">Phone</p>
                                        <p className="text-sm font-bold text-indigo-100">+91 755 244 5566</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <Mail className="text-cyan-400 shrink-0" />
                                    <div>
                                        <p className="text-xs font-black uppercase text-cyan-400 tracking-widest mb-1">Email</p>
                                        <p className="text-sm font-bold text-indigo-100">info@exemplar.edu.in</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer Area */}
            {/* Footer Area */}
            {/* <Footer /> */}
        </div>
    );
};

export default LandingPage;
