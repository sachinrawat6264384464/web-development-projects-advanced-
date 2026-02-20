import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
    "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800"
];

const About = () => {
    const [currentIdx, setCurrentIdx] = useState(0);

    const nextImage = () => setCurrentIdx((prev) => (prev + 1) % galleryImages.length);
    const prevImage = () => setCurrentIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);

    return (
        <section id="about" className="py-24 bg-[#f9fafb] dark:bg-[#000000] transition-colors duration-500 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Left: Description & Video Placeholder */}
                    <div data-aos="fade-right">
                        <h3 className="text-premium-pink font-bold uppercase tracking-[0.3em] mb-2">Our Story</h3>
                        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-premium-deep dark:text-white mb-8">
                            Where Artistry Meets <br /> <span className="italic text-premium-purple dark:text-premium-pink">Relaxation</span>
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-white/70 leading-relaxed mb-8">
                            Luxe Aura was founded with a single mission: to provide a premium salon experience that goes beyond a simple haircut. Our master stylists and therapists are dedicated to bringing out your inner glow while you relax in our luxurious sanctuary.
                        </p>

                        {/* Video Placeholder */}
                        <div className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-2xl mb-10 aspect-video">
                            <img
                                src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800"
                                alt="Salon Video Thumbnail"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-premium-deep/30 flex items-center justify-center">
                                <button className="w-20 h-20 bg-white/90 dark:bg-premium-deep/90 rounded-full flex items-center justify-center text-premium-purple dark:text-premium-pink shadow-2xl transition-transform group-hover:scale-110">
                                    <Play fill="currentColor" size={32} />
                                </button>
                            </div>
                        </div>

                        <a href="#contact" className="inline-block px-10 py-4 bg-premium-deep dark:bg-premium-pink text-white font-bold rounded-full hover:bg-premium-purple dark:hover:bg-[#ff7a9e] transition-all shadow-xl">
                            Connect With Us
                        </a>
                    </div>

                    {/* Right: Modern Slider */}
                    <div className="relative" data-aos="fade-left">
                        <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={currentIdx}
                                    src={galleryImages[currentIdx]}
                                    initial={{ opacity: 0, x: 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -50 }}
                                    transition={{ duration: 0.5 }}
                                    className="w-full h-full object-cover"
                                />
                            </AnimatePresence>

                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

                            <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-4">
                                <button onClick={prevImage} className="w-12 h-12 rounded-full glass dark:bg-premium-deep/50 flex items-center justify-center text-premium-deep dark:text-white hover:bg-premium-pink hover:text-white transition-all shadow-lg">
                                    <ChevronLeft size={24} />
                                </button>
                                <button onClick={nextImage} className="w-12 h-12 rounded-full glass dark:bg-premium-deep/50 flex items-center justify-center text-premium-deep dark:text-white hover:bg-premium-pink hover:text-white transition-all shadow-lg">
                                    <ChevronRight size={24} />
                                </button>
                            </div>
                        </div>

                        {/* Floating Stats Decor */}
                        <div className="absolute -bottom-8 -left-8 bg-white dark:bg-premium-deep p-6 rounded-2xl shadow-2xl hidden md:block">
                            <span className="block text-3xl font-bold text-premium-purple dark:text-premium-pink">12k+</span>
                            <span className="text-gray-500 dark:text-white/60 font-semibold text-sm">Happy Clients</span>
                        </div>
                        <div className="absolute -top-8 -right-8 bg-premium-pink p-6 rounded-2xl shadow-2xl hidden md:block">
                            <span className="block text-3xl font-bold text-white">10+</span>
                            <span className="text-white/80 font-semibold text-sm">Expert Stylists</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
