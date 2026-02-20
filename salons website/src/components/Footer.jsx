import React, { useState, useEffect } from 'react';
import { Instagram, Twitter, Facebook, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    const [visitorCount, setVisitorCount] = useState(0);

    useEffect(() => {
        // Basic local visitor counter
        const isNewSession = !sessionStorage.getItem('visited');
        let count = parseInt(localStorage.getItem('v_count')) || 1245;

        if (isNewSession) {
            count++;
            localStorage.setItem('v_count', count);
            sessionStorage.setItem('visited', 'true');
        }
        setVisitorCount(count);
    }, []);

    return (
        <footer className="relative bg-gradient-to-br from-premium-deep to-premium-purple text-white pt-24 pb-12 overflow-hidden px-6">
            {/* Abstract background blobs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-premium-pink/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">

                    <div className="space-y-6">
                        <h1 className="text-3xl font-playfair font-bold">
                            LUXE<span className="text-premium-pink">AURA</span>
                        </h1>
                        <p className="text-white/70 leading-relaxed">
                            Experience the pinnacle of beauty and relaxation in our premium salon. Professional care for your hair, skin, and soul.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-premium-pink hover:border-premium-pink transition-all">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-premium-pink hover:border-premium-pink transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-premium-pink hover:border-premium-pink transition-all">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-xl font-bold text-premium-pink">Quick Links</h4>
                        <ul className="space-y-4 text-white/70">
                            <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                            <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-xl font-bold text-premium-pink">Contact Info</h4>
                        <ul className="space-y-4 text-white/70">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-premium-pink shrink-0" size={20} />
                                <span>123 Luxury Lane, MG Road, New Delhi</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-premium-pink shrink-0" size={20} />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-premium-pink shrink-0" size={20} />
                                <span>hello@luxeaura.com</span>
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-6 bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/10">
                        <h4 className="text-xl font-bold text-premium-pink">Website Traffic</h4>
                        <div className="space-y-2">
                            <span className="text-4xl font-bold block">{visitorCount.toLocaleString()}</span>
                            <p className="text-white/60 text-sm font-semibold uppercase tracking-widest">Global Visitors</p>
                        </div>
                        <div className="flex items-center gap-2 text-green-400 text-sm font-bold">
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                            Now Online: 42 People
                        </div>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-12 text-center text-white/40 text-sm">
                    <p>© 2025 Luxe Aura Premium Salon. All rights reserved. Designed for Excellence.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
