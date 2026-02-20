import React from 'react';
import { motion } from 'framer-motion';

const AboutUs = () => {
    return (
        <section id="about" className="section-padding bg-maroon-900 overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                {/* Images Grid */}
                <div className="lg:w-1/2 grid grid-cols-2 gap-4 relative">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="pt-12"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1617130863154-8250122718e8?auto=format&fit=crop&q=80"
                            alt="Craftsmanship"
                            className="w-full h-[400px] object-cover border border-gold-accent/30"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80"
                            alt="Tailoring"
                            className="w-full h-[400px] object-cover border border-gold-accent/30"
                        />
                    </motion.div>

                    {/* Decorative Logo Background */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                        <h1 className="text-gold-accent font-cursive text-[20rem]">S</h1>
                    </div>
                </div>

                {/* Content */}
                <div className="lg:w-1/2">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gold-accent font-cursive text-3xl mb-4"
                    >
                        Our Heritage
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif text-white tracking-wide uppercase mb-8"
                    >
                        The Art of <br />
                        <span className="text-gold-accent">Pure Craftsmanship</span>
                    </motion.h2>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-6 text-cream-background font-sans text-lg leading-relaxed opacity-80"
                    >
                        <p>
                            Since 1985, Sanskriti has been dedicated to preserving the rich heritage of Indian textiles.
                            Every weave, every thread, and every pattern tells a story of tradition passed down through generations.
                        </p>
                        <p>
                            Our artisans spend hundreds of hours hand-crafting each masterpiece, ensuring that when you wear a
                            Sanskriti creation, you carry a piece of history and elegance with you.
                        </p>

                        <div className="grid grid-cols-2 gap-8 pt-8">
                            <div>
                                <h4 className="text-gold-accent font-serif text-3xl mb-1">35+</h4>
                                <p className="text-xs uppercase tracking-widest">Years of Legacy</p>
                            </div>
                            <div>
                                <h4 className="text-gold-accent font-serif text-3xl mb-1">500+</h4>
                                <p className="text-xs uppercase tracking-widest">Master Artisans</p>
                            </div>
                        </div>

                        <button className="luxury-button mt-12 bg-transparent hover:bg-gold-accent hover:text-maroon-900 border-gold-accent">
                            Read Our Story
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
