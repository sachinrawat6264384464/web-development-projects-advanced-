import React, { useState, useEffect } from 'react';
import { Instagram, MessageCircle, Menu, X, Sun, Moon } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);

        // Default to light mode unless explicitly saved as dark
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsDarkMode(true);
            document.documentElement.classList.add('dark');
        } else {
            setIsDarkMode(false);
            document.documentElement.classList.remove('dark');
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        const newMode = !isDarkMode;
        setIsDarkMode(newMode);

        if (newMode) {
            document.documentElement.classList.add('dark');
            localStorage.theme = 'dark';
            console.log("Global Dark Mode: ON");
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.theme = 'light';
            console.log("Global Dark Mode: OFF");
        }
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3 px-6 md:px-12 bg-white/90 dark:bg-premium-deep/90 backdrop-blur-md shadow-lg' : 'py-5 px-6 md:px-12 bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="logo cursor-pointer">
                    <h1 className="text-2xl md:text-3xl font-playfair font-bold text-premium-deep dark:text-white">
                        LUXE<span className="text-premium-pink">AURA</span>
                    </h1>
                </div>

                <div className="hidden md:flex items-center space-x-10 text-sm uppercase tracking-widest font-semibold text-premium-deep dark:text-white/80">
                    <a href="#home" className="hover:text-premium-pink transition-colors">Home</a>
                    <a href="#about" className="hover:text-premium-pink transition-colors">About</a>
                    <a href="#services" className="hover:text-premium-pink transition-colors">Services</a>
                    <a href="#contact" className="hover:text-premium-pink transition-colors">Contact</a>
                </div>

                <div className="flex items-center space-x-5">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full hover:bg-premium-pink/10 transition-colors text-premium-deep dark:text-white"
                        aria-label="Toggle Dark Mode"
                    >
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                        className="text-premium-deep dark:text-white hover:text-premium-pink transition-all hover:scale-110">
                        <Instagram size={22} />
                    </a>
                    <a href="https://wa.me/yournumber" target="_blank" rel="noopener noreferrer"
                        className="text-premium-deep dark:text-white hover:text-premium-pink transition-all hover:scale-110">
                        <MessageCircle size={22} />
                    </a>
                    <button
                        className="md:hidden text-premium-deep dark:text-white p-1"
                        onClick={() => setIsMenuOpen(true)}
                    >
                        <Menu size={28} />
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 bg-white dark:bg-premium-deep z-[60] flex flex-col items-center justify-center space-y-8 text-2xl transition-all duration-500 transform ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
                }`}>
                <button
                    className="absolute top-6 right-6 text-premium-deep dark:text-white"
                    onClick={() => setIsMenuOpen(false)}
                >
                    <X size={32} />
                </button>
                {['Home', 'About', 'Services', 'Contact'].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="font-playfair font-bold text-premium-deep dark:text-white hover:text-premium-pink transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        {item}
                    </a>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;
