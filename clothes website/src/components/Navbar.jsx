import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-maroon-900 py-4 shadow-xl' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                {/* Mobile Menu Icon */}
                <div className="md:hidden">
                    <Menu
                        className="text-gold-accent cursor-pointer"
                        onClick={() => setIsMobileMenuOpen(true)}
                    />
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex space-x-8 text-cream-background font-serif text-sm tracking-widest">
                    <a href="#home" className="hover:text-gold-accent transition-colors">HOME</a>
                    <a href="#collections" className="hover:text-gold-accent transition-colors">COLLECTIONS</a>
                    <a href="#about" className="hover:text-gold-accent transition-colors">ABOUT</a>
                </div>

                {/* Logo */}
                <div className="text-center">
                    <h1 className="text-gold-accent font-cursive text-3xl md:text-4xl">Sanskriti</h1>
                    <p className="text-gold-accent/70 text-[10px] tracking-[0.3em] font-serif uppercase">Boutique</p>
                </div>

                {/* Right Icons & Tablet/Desktop Links */}
                <div className="flex items-center space-x-6">
                    <div className="hidden md:flex space-x-8 text-cream-background font-serif text-sm tracking-widest mr-8">
                        <a href="#festive" className="hover:text-gold-accent transition-colors">FESTIVE</a>
                        <a href="#visit" className="hover:text-gold-accent transition-colors">APPOINTMENT</a>
                    </div>
                    <div className="flex space-x-4 text-gold-accent">
                        <Search size={20} className="cursor-pointer hover:text-white transition-colors" />
                        <Heart size={20} className="cursor-pointer hover:text-white transition-colors" />
                        <ShoppingBag size={20} className="cursor-pointer hover:text-white transition-colors" />
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        className="fixed inset-0 bg-maroon-900 z-[60] flex flex-col p-8"
                    >
                        <div className="flex justify-between items-center mb-12">
                            <h1 className="text-gold-accent font-cursive text-3xl">Sanskriti</h1>
                            <X className="text-gold-accent cursor-pointer" onClick={() => setIsMobileMenuOpen(false)} />
                        </div>
                        <div className="flex flex-col space-y-8 text-cream-background font-serif text-2xl">
                            <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>HOME</a>
                            <a href="#collections" onClick={() => setIsMobileMenuOpen(false)}>COLLECTIONS</a>
                            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>ABOUT</a>
                            <a href="#festive" onClick={() => setIsMobileMenuOpen(false)}>FESTIVE</a>
                            <a href="#visit" onClick={() => setIsMobileMenuOpen(false)}>APPOINTMENT</a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
