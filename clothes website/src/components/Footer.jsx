import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-maroon-900 border-t border-gold-accent/20">
            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-gold-accent font-cursive text-4xl mb-1">Sanskriti</h2>
                            <p className="text-gold-accent/70 text-[10px] tracking-[0.3em] font-serif uppercase">Boutique</p>
                        </div>
                        <p className="text-cream-background font-sans text-sm leading-relaxed opacity-60">
                            Defining elegance and tradition since 1985. Our pieces are handcrafted masterpieces designed for your most precious moments.
                        </p>
                        <div className="flex space-x-4 text-gold-accent">
                            <a href="#" className="hover:text-white transition-colors duration-300"><Instagram size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors duration-300"><Facebook size={20} /></a>
                            <a href="#" className="hover:text-white transition-colors duration-300"><Twitter size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-serif uppercase tracking-widest mb-8 border-b border-gold-accent/20 pb-2 inline-block">Explore</h4>
                        <ul className="space-y-4 text-cream-background/60 font-sans text-sm">
                            <li><a href="#collections" className="hover:text-gold-accent transition-colors">Bridal Collection</a></li>
                            <li><a href="#collections" className="hover:text-gold-accent transition-colors">Exclusive Sarees</a></li>
                            <li><a href="#collections" className="hover:text-gold-accent transition-colors">Men's Ethnic</a></li>
                            <li><a href="#about" className="hover:text-gold-accent transition-colors">Our Story</a></li>
                            <li><a href="#visit" className="hover:text-gold-accent transition-colors">Book Invitation</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-serif uppercase tracking-widest mb-8 border-b border-gold-accent/20 pb-2 inline-block">Contact Us</h4>
                        <ul className="space-y-6 text-cream-background/60 font-sans text-sm">
                            <li className="flex items-start space-x-4">
                                <MapPin size={18} className="text-gold-accent shrink-0" />
                                <span>123, Heritage Road, <br />Boutique District, Mumbai - 400001</span>
                            </li>
                            <li className="flex items-center space-x-4">
                                <Phone size={18} className="text-gold-accent shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center space-x-4">
                                <Mail size={18} className="text-gold-accent shrink-0" />
                                <span>luxury@sanskriti.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter / WhatsApp */}
                    <div className="space-y-8">
                        <div>
                            <h4 className="text-white font-serif uppercase tracking-widest mb-8 border-b border-gold-accent/20 pb-2 inline-block">Direct Connect</h4>
                            <p className="text-cream-background/60 text-sm mb-6">Chat with our personal stylist on WhatsApp for custom designs.</p>
                            <button className="flex items-center space-x-3 bg-[#25D366] text-white px-6 py-3 tracking-widest text-xs uppercase font-bold hover:brightness-110 transition-all rounded-none w-full justify-center">
                                <MessageCircle size={18} />
                                <span>Message on WhatsApp</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-20 pt-8 border-t border-gold-accent/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-cream-background/40 font-serif">
                    <p>© 2025 Sanskriti Boutique. All Rights Reserved.</p>
                    <div className="flex space-x-8">
                        <a href="#" className="hover:text-gold-accent transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-gold-accent transition-colors">Privacy Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
