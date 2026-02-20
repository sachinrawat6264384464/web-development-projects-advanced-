import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import FeaturedProducts from './components/FeaturedProducts';
import AboutUs from './components/AboutUs';
import FestiveSection from './components/FestiveSection';
import Testimonials from './components/Testimonials';
import AppointmentForm from './components/AppointmentForm';
import Footer from './components/Footer';

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading for luxury feel
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-cream-background selection:bg-gold-accent selection:text-maroon-900">
            <AnimatePresence>
                {loading ? (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-maroon-900"
                    >
                        <div className="text-center">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-gold-accent font-cursive text-6xl mb-4"
                            >
                                Sanskriti
                            </motion.h1>
                            <div className="w-48 h-1 bg-maroon-700 mx-auto relative overflow-hidden">
                                <motion.div
                                    initial={{ left: '-100%' }}
                                    animate={{ left: '100%' }}
                                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                    className="absolute inset-0 bg-gold-accent"
                                />
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.main
                        key="content"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <Navbar />
                        <Hero />
                        <Collections />
                        <FeaturedProducts />
                        <AboutUs />
                        <FestiveSection />
                        <Testimonials />
                        <AppointmentForm />
                        <Footer />
                    </motion.main>
                )}
            </AnimatePresence>
        </div>
    );
}

export default App;
