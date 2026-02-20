import React from 'react';
import { motion } from 'framer-motion';

const collections = [
    {
        title: 'Sarees',
        image: 'https://plus.unsplash.com/premium_photo-1682090260563-349864412013?q=80&w=2070&auto=format&fit=crop',
        count: '120+ Styles'
    },
    {
        title: 'Lehengas',
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=2070&auto=format&fit=crop',
        count: '85+ Styles'
    },
    {
        title: 'Kurtas',
        image: 'https://plus.unsplash.com/premium_photo-1682092193633-e71a0709fb58?q=80&w=2070&auto=format&fit=crop',
        count: '50+ Styles'
    },
    {
        title: 'Indo-Western',
        image: 'https://plus.unsplash.com/premium_photo-1682095711200-def3571d87f7?q=80&w=2070&auto=format&fit=crop',
        count: '40+ Styles'
    },
    {
        title: 'Wedding Wear',
        image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=2070&auto=format&fit=crop',
        count: 'Exclusive'
    }
];

const Collections = () => {
    return (
        <section id="collections" className="section-padding bg-cream-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-gold-accent font-cursive text-2xl mb-2"
                    >
                        Curated for You
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-serif text-maroon-800 tracking-wide uppercase"
                    >
                        Our Collections
                    </motion.h2>
                    <div className="w-24 h-1 bg-gold-accent mx-auto mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {collections.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className={`group relative overflow-hidden aspect-[3/4] cursor-pointer ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                                }`}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-maroon-900/40 group-hover:bg-maroon-900/20 transition-colors duration-500" />
                            <div className="absolute inset-0 flex flex-col items-center justify-center border-[1px] border-gold-accent/0 group-hover:border-gold-accent/50 m-4 transition-all duration-500">
                                <p className="text-gold-accent font-cursive text-2xl mb-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    {item.count}
                                </p>
                                <h3 className="text-white font-serif text-3xl tracking-widest uppercase mb-4">
                                    {item.title}
                                </h3>
                                <div className="h-[1px] w-0 bg-white group-hover:w-16 transition-all duration-500" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Collections;
