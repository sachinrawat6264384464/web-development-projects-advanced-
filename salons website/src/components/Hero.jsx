import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const slides = [
    {
        image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920',
        title: 'Elegance Redefined',
        subtitle: 'Your Beauty, Our Masterpiece'
    },
    {
        image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1920',
        title: 'Style That Speaks',
        subtitle: 'Luxury Hair & Glow'
    },
    {
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=1920',
        title: 'Pure Relaxation',
        subtitle: 'Revitalize Your Soul'
    }
];

const Hero = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-white dark:bg-black transition-colors duration-500">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className="absolute inset-0"
                >
                    <div className="absolute inset-0 bg-black/40 z-10" />
                    <img
                        src={slides[current].image}
                        alt="Salon Hero"
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
                <motion.h2
                    key={`h2-${current}`}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-premium-pink/90 text-sm md:text-lg font-bold uppercase tracking-[0.4em] mb-4"
                >
                    {slides[current].title}
                </motion.h2>

                <motion.h1
                    key={`h1-${current}`}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-white text-5xl md:text-8xl font-playfair font-bold leading-tight mb-8"
                >
                    {slides[current].subtitle.split(', ').map((text, i) => (
                        <React.Fragment key={i}>
                            {i === 1 ? <span className="italic text-premium-pink">{text}</span> : text}
                            {i === 0 && <br />}
                        </React.Fragment>
                    ))}
                </motion.h1>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <a href="#contact" className="w-full sm:w-auto px-10 py-4 bg-premium-pink hover:bg-[#ff7a9e] text-white font-bold rounded-full transition-all hover:scale-105 shadow-xl shadow-premium-pink/30 text-lg">
                        Book Appointment
                    </a>
                    <a href="#services" className="w-full sm:w-auto px-10 py-4 border-2 border-white/50 hover:border-premium-pink text-white font-bold rounded-full transition-all hover:bg-white/10 text-lg">
                        Our Services
                    </a>
                </motion.div>
            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
            >
                <ChevronDown size={32} className="text-white/50" />
            </motion.div>
        </section>
    );
};

export default Hero;
