import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const galleryItems = [
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1595475243692-32009aa42e43?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1527799822340-304cfec5a31a?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800"
];

const Gallery = () => {
    const [selectedImg, setSelectedImg] = useState(null);

    return (
        <section id="gallery" className="py-24 bg-premium-grey dark:bg-[#1a102e] transition-colors duration-500 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h3 className="text-premium-pink font-bold uppercase tracking-[0.3em] mb-2">Our Portfolio</h3>
                    <h2 className="text-4xl md:text-5xl font-playfair font-bold text-premium-deep dark:text-white mb-8">Review Gallery</h2>
                    <button
                        className="px-10 py-4 bg-premium-purple dark:bg-premium-pink text-white font-bold rounded-full hover:bg-premium-deep dark:hover:bg-[#ff7a9e] transition-all shadow-xl"
                        onClick={() => setSelectedImg(galleryItems[0])}
                    >
                        View All Reviews
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {galleryItems.map((img, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.05 }}
                            className="relative group cursor-pointer aspect-square rounded-2xl overflow-hidden shadow-lg"
                            onClick={() => setSelectedImg(img)}
                            data-aos="zoom-in"
                            data-aos-delay={index * 50}
                        >
                            <img src={img} alt="Salon Work" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-premium-deep/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <ZoomIn className="text-white" size={40} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-6"
                        onClick={() => setSelectedImg(null)}
                    >
                        <button className="absolute top-10 right-10 text-white hover:text-premium-pink transition-colors">
                            <X size={40} />
                        </button>
                        <motion.img
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                            src={selectedImg}
                            className="max-w-full max-h-full rounded-2xl shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;
