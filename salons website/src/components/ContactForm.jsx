import React, { useState } from 'react';
import { Send, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactForm = () => {
    const [status, setStatus] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        // Admin WhatsApp Number
        const adminPhone = "+919876543210";

        // Construct WhatsApp Message
        const text = `*New Inquiry from Luxe Aura Website*%0A%0A` +
            `*Name:* ${formData.name}%0A` +
            `*Email:* ${formData.email}%0A` +
            `*Phone:* ${formData.phone}%0A` +
            `*Message:* ${formData.message}`;

        const whatsappUrl = `https://wa.me/${adminPhone}?text=${text}`;

        // Simulate a slight delay for better UX
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            setStatus('success');
            setFormData({ name: '', email: '', phone: '', message: '' });
            setTimeout(() => setStatus(''), 3000);
        }, 1200);
    };

    return (
        <section className="py-24 bg-white dark:bg-[#000000] transition-colors duration-500 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div data-aos="fade-right">
                        <h3 className="text-premium-pink font-bold uppercase tracking-[0.3em] mb-4">Get In Touch</h3>
                        <h2 className="text-4xl md:text-6xl font-playfair font-bold text-premium-deep dark:text-white mb-8 leading-tight">
                            Ready for Your <br />
                            <span className="text-premium-pink italic">Transformation?</span>
                        </h2>
                        <p className="text-gray-600 dark:text-white/60 text-lg leading-relaxed mb-8 max-w-md">
                            Fill out the form and our beauty consultants will get back to you within 24 hours to confirm your premium appointment.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-premium-deep dark:text-white">
                                <div className="w-12 h-12 rounded-2xl bg-premium-pink/10 flex items-center justify-center text-premium-pink">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 uppercase tracking-widest font-bold">Call Us</p>
                                    <p className="font-bold">+91 98765 43210</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-premium-deep dark:text-white">
                                <div className="w-12 h-12 rounded-2xl bg-premium-purple/10 flex items-center justify-center text-premium-purple">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 uppercase tracking-widest font-bold">Email Us</p>
                                    <p className="font-bold">hello@luxeaura.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative" data-aos="fade-left">
                        <div className="absolute -inset-4 bg-gradient-to-tr from-premium-pink/20 to-premium-purple/20 blur-3xl rounded-[3rem] -z-10" />

                        <form
                            onSubmit={handleSubmit}
                            className="bg-white/80 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 p-10 rounded-[2.5rem] shadow-2xl space-y-6"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-500 dark:text-white/40 uppercase tracking-wider ml-1">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            className="w-full bg-premium-grey/50 dark:bg-white/5 border-none focus:ring-2 focus:ring-premium-pink rounded-2xl py-4 pl-12 pr-4 text-premium-deep dark:text-white transition-all outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-500 dark:text-white/40 uppercase tracking-wider ml-1">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john@example.com"
                                            className="w-full bg-premium-grey/50 dark:bg-white/5 border-none focus:ring-2 focus:ring-premium-pink rounded-2xl py-4 pl-12 pr-4 text-premium-deep dark:text-white transition-all outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-500 dark:text-white/40 uppercase tracking-wider ml-1">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 00000 00000"
                                        className="w-full bg-premium-grey/50 dark:bg-white/5 border-none focus:ring-2 focus:ring-premium-pink rounded-2xl py-4 pl-12 pr-4 text-premium-deep dark:text-white transition-all outline-none"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-500 dark:text-white/40 uppercase tracking-wider ml-1">Special Message</label>
                                <div className="relative">
                                    <MessageSquare className="absolute left-4 top-6 text-gray-400" size={18} />
                                    <textarea
                                        rows="4"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us about the services you're interested in..."
                                        className="w-full bg-premium-grey/50 dark:bg-white/5 border-none focus:ring-2 focus:ring-premium-pink rounded-2xl py-4 pl-12 pr-4 text-premium-deep dark:text-white transition-all outline-none resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="w-full py-5 bg-gradient-to-r from-premium-pink to-premium-purple hover:scale-[1.02] active:scale-[0.98] text-white font-bold rounded-2xl shadow-xl shadow-premium-pink/20 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                            >
                                {status === 'sending' ? (
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : status === 'success' ? (
                                    "Message Sent Successfully!"
                                ) : (
                                    <>
                                        Send Message <Send size={20} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
