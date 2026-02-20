import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Phone, MessageSquare } from 'lucide-react';

const AppointmentForm = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section id="visit" className="section-padding bg-maroon-900 overflow-hidden relative">
            {/* Background patterns */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gold-accent opacity-20" />
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gold-accent opacity-20" />

            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch gap-0 bg-white shadow-2xl overflow-hidden">
                {/* Left Side - Visual */}
                <div className="lg:w-1/2 relative min-h-[400px]">
                    <img
                        src="https://images.unsplash.com/photo-1574634534894-89d7576c8259?auto=format&fit=crop&q=80"
                        alt="Boutique Interior"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-maroon-900/40 flex flex-col justify-end p-12 text-white">
                        <h3 className="font-serif text-3xl mb-4 uppercase tracking-widest">Visit Our Flagship Store</h3>
                        <p className="text-cream-background font-sans max-w-sm mb-6 opacity-90">
                            Experience the luxury of personalized styling sessions with our expert consultants.
                            We'll help you find the perfect outfit for your special moments.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center space-x-4">
                                <div className="w-8 h-8 rounded-full bg-gold-accent/20 flex items-center justify-center text-gold-accent">
                                    <Phone size={16} />
                                </div>
                                <span className="text-sm tracking-widest">+91 98765 43210</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="lg:w-1/2 p-12 bg-cream-50">
                    <div className="mb-10 text-center lg:text-left">
                        <h2 className="text-4xl font-serif text-maroon-800 uppercase tracking-wide">Book Appointment</h2>
                        <div className="w-16 h-1 bg-gold-accent mt-4 mx-auto lg:mx-0" />
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative">
                                <label className="text-[10px] uppercase tracking-widest text-maroon-400 block mb-2 font-bold">Your Name</label>
                                <div className="flex items-center border-b border-maroon-100 focus-within:border-gold-accent transition-colors pb-2">
                                    <User size={16} className="text-gold-accent mr-3" />
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        required
                                        className="bg-transparent border-none outline-none w-full text-maroon-800 font-sans"
                                    />
                                </div>
                            </div>
                            <div className="relative">
                                <label className="text-[10px] uppercase tracking-widest text-maroon-400 block mb-2 font-bold">Contact Number</label>
                                <div className="flex items-center border-b border-maroon-100 focus-within:border-gold-accent transition-colors pb-2">
                                    <Phone size={16} className="text-gold-accent mr-3" />
                                    <input
                                        type="tel"
                                        placeholder="+91 XXXXX XXXXX"
                                        required
                                        className="bg-transparent border-none outline-none w-full text-maroon-800 font-sans"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative">
                                <label className="text-[10px] uppercase tracking-widest text-maroon-400 block mb-2 font-bold">Preferred Date</label>
                                <div className="flex items-center border-b border-maroon-100 focus-within:border-gold-accent transition-colors pb-2">
                                    <Calendar size={16} className="text-gold-accent mr-3" />
                                    <input
                                        type="date"
                                        required
                                        className="bg-transparent border-none outline-none w-full text-maroon-800 font-sans"
                                    />
                                </div>
                            </div>
                            <div className="relative">
                                <label className="text-[10px] uppercase tracking-widest text-maroon-400 block mb-2 font-bold">Time Slot</label>
                                <div className="flex items-center border-b border-maroon-100 focus-within:border-gold-accent transition-colors pb-2">
                                    <Clock size={16} className="text-gold-accent mr-3" />
                                    <select className="bg-transparent border-none outline-none w-full text-maroon-800 font-sans appearance-none">
                                        <option>Morning (11:00 AM - 1:00 PM)</option>
                                        <option>Afternoon (1:00 PM - 4:00 PM)</option>
                                        <option>Evening (4:00 PM - 7:00 PM)</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <label className="text-[10px] uppercase tracking-widest text-maroon-400 block mb-2 font-bold">Occasion Details</label>
                            <div className="flex items-start border-b border-maroon-100 focus-within:border-gold-accent transition-colors pb-2">
                                <MessageSquare size={16} className="text-gold-accent mr-3 mt-1" />
                                <textarea
                                    placeholder="Tell us about the occasion you are dressing up for..."
                                    rows="3"
                                    className="bg-transparent border-none outline-none w-full text-maroon-800 font-sans resize-none"
                                ></textarea>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className={`w-full luxury-button mt-8 flex items-center justify-center ${submitted ? 'bg-gold-700' : ''}`}
                            disabled={submitted}
                        >
                            {submitted ? "Appointment Booked!" : "Confirm Booking"}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default AppointmentForm;
