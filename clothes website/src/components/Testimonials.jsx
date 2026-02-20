import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
    {
        name: "Ananya Sharma",
        role: "Bride-to-be",
        text: "The experience at Sanskriti was magical. My bridal lehanga was exactly how I imagined it - pure elegance and perfection.",
        stars: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80"
    },
    {
        name: "Rajesh Malhotra",
        role: "Fashion Designer",
        text: "Minimalist yet royal. Their collection of hand-woven kurtas is unparalleled in terms of quality and craftsmanship.",
        stars: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80"
    },
    {
        name: "Priyanka V.",
        role: "Regular Customer",
        text: "I've been wearing Sanskriti sarees for a decade. The fabric quality and the unique designs always make me stand out.",
        stars: 5,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80"
    }
];

const Testimonials = () => {
    return (
        <section className="section-padding bg-cream-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gold-accent font-cursive text-2xl mb-2"
                    >
                        Hearts speak loudest
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif text-maroon-800 tracking-wide uppercase"
                    >
                        Our Cherished Guests
                    </motion.h2>
                    <div className="w-24 h-1 bg-gold-accent mx-auto mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            className="relative bg-white p-10 shadow-xl border-t-4 border-gold-accent group hover:-translate-y-2 transition-transform duration-500"
                        >
                            <Quote className="absolute top-6 right-6 text-gold-accent/10 w-16 h-16" />

                            <div className="flex items-center space-x-4 mb-8">
                                <img
                                    src={review.image}
                                    alt={review.name}
                                    className="w-16 h-16 rounded-none object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                                <div>
                                    <h4 className="text-maroon-800 font-serif font-bold uppercase tracking-widest text-sm">{review.name}</h4>
                                    <p className="text-gold-accent text-xs italic">{review.role}</p>
                                </div>
                            </div>

                            <div className="flex space-x-1 mb-6 text-gold-accent">
                                {[...Array(review.stars)].map((_, i) => (
                                    <Star key={i} size={14} fill="currentColor" />
                                ))}
                            </div>

                            <p className="text-maroon-400 font-sans italic leading-relaxed">
                                "{review.text}"
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
