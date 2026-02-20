import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen w-full overflow-hidden bg-maroon-900">
            {/* Background Image / Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-40 scale-110"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&q=80')`
                }}
            />

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-gold-accent font-cursive text-3xl md:text-5xl mb-4 italic"
                >
                    Tradition Meets Style
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-white font-serif text-5xl md:text-8xl mb-8 tracking-wider uppercase"
                >
                    Elegance in <br />
                    <span className="text-gold-accent">Every Thread</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <a href="#collections" className="luxury-button group">
                        Explore Collection
                        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                    </a>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-10 left-10 hidden lg:block">
                <div className="w-1 h-32 bg-gold-accent/30 relative">
                    <motion.div
                        animate={{ top: ['0%', '100%', '0%'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute left-[-2px] w-2 h-2 bg-gold-accent rounded-full"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
