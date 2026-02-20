import React from 'react';
import { motion } from 'framer-motion';

const services = [
    {
        name: "Classic Haircut",
        price: "₹499",
        image: "https://images.unsplash.com/photo-1621605815841-aa8e19666bc0?auto=format&fit=crop&q=80&w=800",
        description: "Precision cutting tailored to your face shape."
    },
    {
        name: "Bridal Makeup",
        price: "₹4,999",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
        description: "Look your absolute best on your special day."
    },
    {
        name: "Luxury Facial",
        price: "₹1,299",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
        description: "Revitalize your skin with premium serums."
    },
    {
        name: "Hair Coloring",
        price: "₹1,999",
        image: "https://images.unsplash.com/photo-1634449507606-57731d7189d7?auto=format&fit=crop&q=80&w=800",
        description: "Global color or artistic highlights."
    },
    {
        name: "Nail Art",
        price: "₹899",
        image: "https://images.unsplash.com/photo-1604654894610-df49ff66a7cb?auto=format&fit=crop&q=80&w=800",
        description: "Express your creativity with stunning nails."
    },
    {
        name: "Spa Therapy",
        price: "₹2,499",
        image: "https://images.unsplash.com/photo-1544161515-4af6b1d8b159?auto=format&fit=crop&q=80&w=800",
        description: "Full body relaxation and detoxification."
    }
];

const Services = () => {
    return (
        <section id="services" className="py-24 px-6 bg-[#ffffff] dark:bg-[#000000] transition-colors duration-500">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h3 className="text-premium-pink font-bold uppercase tracking-[0.3em] mb-2">Our Offerings</h3>
                    <h2 className="text-4xl md:text-5xl font-playfair font-bold text-premium-deep dark:text-white">Premium Salon Services</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-premium-purple to-premium-pink mx-auto mt-6"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            className="group relative bg-premium-grey dark:bg-white/5 rounded-2xl overflow-hidden shadow-xl"
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                        >
                            <div className="h-72 overflow-hidden relative">
                                <img
                                    src={service.image}
                                    alt={service.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute top-4 right-4 bg-white/90 dark:bg-premium-deep/90 backdrop-blur-md px-4 py-2 rounded-full font-bold text-premium-purple dark:text-premium-pink shadow-lg">
                                    {service.price}
                                </div>
                            </div>
                            <div className="p-8">
                                <h4 className="text-xl font-bold text-premium-deep dark:text-white mb-2 group-hover:text-premium-pink transition-colors">
                                    {service.name}
                                </h4>
                                <p className="text-gray-600 dark:text-white/60 mb-6 leading-relaxed">
                                    {service.description}
                                </p>
                                <button className="text-premium-purple dark:text-premium-pink font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                                    Book Service <span className="text-premium-pink">→</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
