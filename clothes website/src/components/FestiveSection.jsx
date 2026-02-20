import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FestiveSection = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 12,
        hours: 8,
        minutes: 45,
        seconds: 32
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
                if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
                return prev;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="festive" className="relative section-padding overflow-hidden">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-cream-50" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-maroon-900/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-accent/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row gap-16 items-center">
                <div className="lg:w-1/2">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gold-accent font-cursive text-3xl mb-4"
                    >
                        Special Celebration
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-serif text-maroon-800 tracking-wide uppercase mb-6"
                    >
                        Festive & <br />Wedding <span className="text-gold-accent font-cursive normal-case text-5xl">Gala</span>
                    </motion.h2>
                    <p className="text-maroon-400 font-sans text-lg mb-12 max-w-md">
                        Unveiling our exclusive bridal and festive collection. Book your customized fitting sessions now.
                    </p>

                    <div className="flex space-x-4 md:space-x-8 mb-12">
                        {[
                            { label: 'Days', val: timeLeft.days },
                            { label: 'Hrs', val: timeLeft.hours },
                            { label: 'Min', val: timeLeft.minutes },
                            { label: 'Sec', val: timeLeft.seconds }
                        ].map((unit, i) => (
                            <div key={i} className="text-center">
                                <div className="w-16 h-16 md:w-20 md:h-20 bg-white border border-gold-accent/20 flex items-center justify-center text-2xl md:text-3xl font-serif text-maroon-800 shadow-lg">
                                    {unit.val.toString().padStart(2, '0')}
                                </div>
                                <p className="text-[10px] uppercase tracking-widest mt-2 text-maroon-400">{unit.label}</p>
                            </div>
                        ))}
                    </div>

                    <button className="luxury-button">
                        Book Early Designs
                    </button>
                </div>

                <div className="lg:w-1/2 relative">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="relative z-20"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&q=80"
                            alt="Bridal Collection"
                            className="w-full h-[600px] object-cover border-[10px] border-white shadow-2xl"
                        />

                        {/* Floating Card */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute -bottom-10 -left-10 bg-maroon-900 p-8 shadow-2xl hidden md:block"
                        >
                            <h4 className="text-gold-accent font-serif text-xl mb-1 uppercase tracking-widest">Bridal Couture</h4>
                            <p className="text-cream-background/60 text-sm">Starts at ₹1,50,000</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default FestiveSection;
