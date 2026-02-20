import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
    BookOpen,
    User,
    Lock,
    Loader2,
    ArrowLeft,
    ShieldCheck,
    RefreshCcw,
    Building2,
    Settings
} from 'lucide-react';

const Login = () => {
    const [loginRole, setLoginRole] = useState('STUDENT'); // STUDENT, STAFF, ADMIN
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [captchaInput, setCaptchaInput] = useState('');
    const [captchaValue, setCaptchaValue] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    // Generate random captcha
    const generateCaptcha = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let result = '';
        for (let i = 0; i < 5; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setCaptchaValue(result);
    };

    useEffect(() => {
        generateCaptcha();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (captchaInput.toUpperCase() !== captchaValue) {
            setError('Captcha code does not match. Please try again.');
            generateCaptcha();
            setCaptchaInput('');
            return;
        }

        setIsSubmitting(true);

        // Map UI roles to backend roles if necessary, here we just pass username/password
        const success = await login(username, password);
        if (success) {
            navigate('/dashboard');
        } else {
            setError('Authentication failed. Check your ' + (loginRole === 'STUDENT' ? 'Enrollment ID' : 'Username') + ' or Password.');
            generateCaptcha();
        }
        setIsSubmitting(false);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row shadow-2xl overflow-hidden font-sans">
            {/* Left side: Branding (Simplified & Modern) */}
            <div className="hidden md:flex md:w-1/2 bg-indigo-900 relative items-center justify-center p-12 overflow-hidden border-r-8 border-cyan-500">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

                <div className="relative z-10 text-white space-y-10 max-w-sm text-center">
                    <Link to="/" className="inline-flex items-center gap-2 group bg-white/10 px-6 py-2 rounded-full backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all text-xs font-black uppercase tracking-widest">
                        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>

                    <div className="space-y-4">
                        <div className="bg-white p-5 rounded-3xl w-24 h-24 mx-auto shadow-2xl flex items-center justify-center">
                            <GraduationCap className="text-indigo-900 w-12 h-12" />
                        </div>
                        <h1 className="text-3xl font-black tracking-tighter leading-none uppercase">EXEMPLAR PORTAL ACCESS</h1>
                        <p className="text-indigo-200 font-bold leading-relaxed text-sm uppercase tracking-wide">
                            Empowering Tomorrow's Engineers Today
                        </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm text-left">
                        <p className="text-[10px] font-black text-cyan-400 uppercase tracking-[2px] mb-4">Secure Gateway</p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-xs font-bold text-indigo-100">
                                <ShieldCheck size={16} className="text-cyan-400" /> Advanced Role Validation
                            </li>
                            <li className="flex items-center gap-3 text-xs font-bold text-indigo-100">
                                <ShieldCheck size={16} className="text-cyan-400" /> Dynamic Captcha Protection
                            </li>
                            <li className="flex items-center gap-3 text-xs font-bold text-indigo-100">
                                <ShieldCheck size={16} className="text-cyan-400" /> End-to-End Encryption
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Right side: Login Form */}
            <div className="flex-1 flex items-center justify-center p-8 bg-white relative">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center md:text-left space-y-2">
                        <h2 className="text-4xl font-black text-slate-800 tracking-tighter uppercase">Portal Login</h2>
                        <p className="text-slate-500 font-bold text-sm uppercase tracking-wide">Enter your details to access your dashboard</p>
                    </div>

                    {/* Role Tabs */}
                    <div className="flex p-1.5 bg-slate-100 rounded-2xl border border-slate-200">
                        <button
                            onClick={() => setLoginRole('STUDENT')}
                            className={`flex-1 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${loginRole === 'STUDENT' ? 'bg-white text-blue-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <User size={14} /> Student
                        </button>
                        <button
                            onClick={() => setLoginRole('STAFF')}
                            className={`flex-1 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${loginRole === 'STAFF' ? 'bg-white text-blue-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <Building2 size={14} /> Institute
                        </button>
                        <button
                            onClick={() => setLoginRole('ADMIN')}
                            className={`flex-1 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${loginRole === 'ADMIN' ? 'bg-white text-blue-900 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <Settings size={14} /> Admin
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Username / Enrollment */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                {loginRole === 'STUDENT' ? 'Enrollment ID' : 'Username'}
                            </label>
                            <div className="relative group">
                                <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-900 transition-colors" />
                                <input
                                    type="text"
                                    required
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-900 focus:bg-white transition-all outline-none font-bold text-slate-700 placeholder:font-medium uppercase"
                                    placeholder={loginRole === 'STUDENT' ? "Enrollment Number" : "Username"}
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <div className="flex justify-between px-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secure Password</label>
                                <a href="#" className="text-[10px] font-black text-rose-600 hover:underline uppercase tracking-widest">Forgot?</a>
                            </div>
                            <div className="relative group">
                                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-900 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-900 focus:bg-white transition-all outline-none font-bold text-slate-700 placeholder:font-medium"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {/* Captcha */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Identity Verification</label>
                            <div className="flex gap-4">
                                <div className="flex-1 bg-indigo-50 rounded-2xl border-2 border-indigo-100 flex items-center justify-between px-6 py-4 overflow-hidden relative">
                                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/dust.png')]" />
                                    <span className="text-2xl font-black text-indigo-900 tracking-[8px] italic select-none pointer-events-none relative z-10 drop-shadow-sm">
                                        {captchaValue}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={generateCaptcha}
                                        className="text-indigo-900 hover:rotate-180 transition-transform p-2 bg-white rounded-xl shadow-md"
                                    >
                                        <RefreshCcw size={18} />
                                    </button>
                                </div>
                                <input
                                    type="text"
                                    required
                                    maxLength={5}
                                    value={captchaInput}
                                    onChange={(e) => setCaptchaInput(e.target.value)}
                                    className="w-32 px-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-900 focus:bg-white transition-all outline-none font-black text-slate-700 text-center uppercase tracking-widest"
                                    placeholder="CODE"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="p-4 bg-rose-50 border border-rose-100 text-rose-600 text-[11px] font-black rounded-2xl animate-fade-in flex items-center gap-3">
                                <div className="w-2 h-2 bg-rose-600 rounded-full shrink-0 animate-pulse" />
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-5 bg-indigo-900 hover:bg-cyan-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-indigo-100 hover:shadow-cyan-200 transition-all flex items-center justify-center gap-3 group disabled:opacity-70"
                        >
                            {isSubmitting ? (
                                <Loader2 className="w-6 h-6 animate-spin" />
                            ) : (
                                <span className="flex items-center gap-3">Authenticate & Enter <ShieldCheck size={20} className="group-hover:scale-110 transition-transform" /></span>
                            )}
                        </button>
                    </form>

                    <div className="text-center px-8">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[2px]">
                            Developed by RGPV e-Governance Cell
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
