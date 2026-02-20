import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-indigo-950 text-white py-20 px-4 border-t-8 border-cyan-500">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-6 col-span-1 md:col-span-2">
                    <h1 className="text-3xl font-black tracking-tighter uppercase leading-none">EXEMPLAR POLYTECHNIC</h1>
                    <p className="text-indigo-200 text-sm font-medium leading-relaxed max-w-md">
                        Dedicated to providing high-quality technical education and training to empower the next generation of engineers and professionals.
                    </p>
                    <div className="flex gap-4">
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                            <p className="text-2xl font-black">50K+</p>
                            <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Registered Students</p>
                        </div>
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                            <p className="text-2xl font-black">250+</p>
                            <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Global Partners</p>
                        </div>
                    </div>
                </div>
                <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-cyan-400 mb-8">Contact Info</h4>
                    <div className="space-y-4 text-xs font-bold text-indigo-100">
                        <p className="flex gap-3"><MapPin size={16} className="text-cyan-500" /> Education Hub, MP 462001</p>
                        <p className="flex gap-3"><Phone size={16} className="text-cyan-500" /> +91 755 244 5566</p>
                        <p className="flex gap-3"><Mail size={16} className="text-cyan-500" /> info@exemplar.edu.in</p>
                    </div>
                </div>
                <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-cyan-400 mb-8">Quick Links</h4>
                    <ul className="space-y-3 text-xs font-bold text-indigo-100">
                        <li><a href="#" className="hover:text-cyan-400 transition-colors">Digital Library</a></li>
                        <li><a href="#" className="hover:text-cyan-400 transition-colors">Skill Development</a></li>
                        <li><a href="#" className="hover:text-cyan-400 transition-colors">Innovation Lab</a></li>
                        <li><a href="#" className="hover:text-cyan-400 transition-colors">Alumni Network</a></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto border-t border-indigo-900 mt-12 pt-8 text-center">
                <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">
                    © {new Date().getFullYear()} Exemplar Polytechnic Institute. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
