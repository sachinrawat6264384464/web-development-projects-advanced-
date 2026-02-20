import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Eye, Heart, X } from 'lucide-react';

const products = [
    {
        id: 1,
        name: 'Royal Silk Saree',
        price: '₹24,999',
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2070&auto=format&fit=crop',
        tag: 'Trending'
    },
    {
        id: 2,
        name: 'Bridal Velvet Lehenga',
        price: '₹85,500',
        image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=2070&auto=format&fit=crop',
        tag: 'New'
    },
    {
        id: 3,
        name: 'Mirror Work Kurta',
        price: '₹12,499',
        image: 'https://plus.unsplash.com/premium_photo-1682092193633-e71a0709fb58?q=80&w=2070&auto=format&fit=crop',
        tag: 'Exclusive'
    },
    {
        id: 4,
        name: 'Floral Print Anarkali',
        price: '₹18,999',
        image: 'https://images.unsplash.com/photo-1617130863154-8250122718e8?q=80&w=2070&auto=format&fit=crop'
    }
];

const FeaturedProducts = () => {
    const [filter, setFilter] = useState('ALL');
    const [selectedProduct, setSelectedProduct] = useState(null);

    const filteredProducts = filter === 'ALL'
        ? products
        : products.filter(p => (p.tag || '').toUpperCase() === filter || (p.name || '').toUpperCase().includes(filter));

    return (
        <section className="section-padding bg-cream-background">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                    <div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-gold-accent font-cursive text-2xl"
                        >
                            Handpicked Luxury
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-serif text-maroon-800 tracking-wide uppercase"
                        >
                            Featured Products
                        </motion.h2>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="flex space-x-8 text-sm font-serif tracking-widest text-maroon-400"
                    >
                        {['ALL', 'TRENDING', 'NEW', 'EXCLUSIVE'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`transition-colors ${filter === f ? 'text-maroon-800 border-b border-gold-accent pb-1' : 'hover:text-maroon-800'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <div className="relative aspect-[3/4] overflow-hidden bg-cream-50 shine-effect">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    {product.tag && (
                                        <span className="absolute top-4 left-4 bg-gold-accent text-white text-[10px] uppercase tracking-widest px-3 py-1 font-serif">
                                            {product.tag}
                                        </span>
                                    )}

                                    {/* Overlay Controls */}
                                    <div className="absolute inset-0 bg-maroon-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                                        <button className="w-12 h-12 bg-white text-maroon-800 rounded-none flex items-center justify-center hover:bg-gold-accent hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 shadow-lg">
                                            <ShoppingBag size={20} />
                                        </button>
                                        <button className="w-12 h-12 bg-white text-maroon-800 rounded-none flex items-center justify-center hover:bg-gold-accent hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 delay-75 shadow-lg">
                                            <Heart size={20} />
                                        </button>
                                        <button
                                            onClick={() => {
                                                console.log("Opening modal for:", product.name);
                                                setSelectedProduct(product);
                                            }}
                                            className="w-12 h-12 bg-white text-maroon-800 rounded-none flex items-center justify-center hover:bg-gold-accent hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 delay-150 shadow-lg"
                                        >
                                            <Eye size={20} />
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-6 text-center">
                                    <h3 className="text-maroon-800 font-serif text-lg tracking-wide group-hover:text-gold-accent transition-colors">
                                        {product.name}
                                    </h3>
                                    <p className="text-maroon-400 font-sans mt-1">{product.price}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Quick View Modal */}
                <AnimatePresence>
                    {selectedProduct && (
                        <motion.div
                            key="quick-view-modal"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-12 bg-maroon-900/90 backdrop-blur-md"
                            onClick={() => setSelectedProduct(null)}
                        >
                            <motion.div
                                initial={{ scale: 0.9, y: 50 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.9, y: 50 }}
                                className="bg-cream-background w-full max-w-5xl max-h-[90vh] overflow-hidden relative flex flex-col md:flex-row shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                                onClick={e => e.stopPropagation()}
                            >
                                <div className="md:w-1/2 aspect-[3/4] md:aspect-auto h-64 md:h-auto">
                                    <img
                                        src={selectedProduct.image}
                                        alt={selectedProduct.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="md:w-1/2 p-8 md:p-16 overflow-y-auto bg-white">
                                    <h3 className="text-4xl font-serif text-maroon-800 mb-4">{selectedProduct.name}</h3>
                                    <p className="text-2xl text-gold-accent font-serif mb-8">{selectedProduct.price}</p>

                                    <div className="space-y-8 text-maroon-600 font-sans leading-relaxed">
                                        <p className="text-lg">Experience the pinnacle of luxury with our {selectedProduct.name}. Each piece is handcrafted by master artisans using centuries-old techniques, blending traditional splendor with contemporary elegance.</p>

                                        <div className="grid grid-cols-1 gap-4 py-6 border-y border-maroon-50">
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] uppercase tracking-widest font-bold">Material</span>
                                                <span className="text-sm">Premium Banarasi Silk</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] uppercase tracking-widest font-bold">Craft</span>
                                                <span className="text-sm">Hand-woven Zardosi</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-[10px] uppercase tracking-widest font-bold">Fitting</span>
                                                <span className="text-sm text-gold-accent font-bold">Custom Fit Available</span>
                                            </div>
                                        </div>

                                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                            <button className="flex-1 luxury-button bg-maroon-800 text-white hover:bg-maroon-700">Add to Boutique Bag</button>
                                            <button className="p-4 border border-maroon-100 hover:bg-cream-50 transition-colors"><Heart size={20} /></button>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedProduct(null)}
                                    className="absolute top-6 right-6 p-2 bg-white/80 rounded-full text-maroon-800 hover:text-gold-accent hover:rotate-90 transition-all duration-300 z-50 shadow-lg"
                                >
                                    <X size={28} />
                                </button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="mt-16 text-center">
                    <button className="luxury-button">
                        View Full Catalog
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
