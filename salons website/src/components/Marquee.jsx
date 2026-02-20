import React from 'react';

const services = [
    "Best Haircut", "Bridal Makeup", "Luxury Spa", "Hair Coloring",
    "Professional Facial", "Global Highlights", "Beard Styling", "Manicure & Pedicure"
];

const Marquee = () => {
    return (
        <section className="bg-gradient-to-r from-premium-deep to-premium-purple dark:from-[#000000] dark:to-[#1a102e] py-5 overflow-hidden border-y border-white/10 transition-colors duration-500">
            <div className="flex whitespace-nowrap">
                <div className="flex animate-marquee">
                    {[...services, ...services].map((service, index) => (
                        <div key={index} className="flex items-center mx-8">
                            <span className="text-white font-bold text-lg md:text-2xl tracking-widest uppercase">
                                {service}
                            </span>
                            <span className="mx-8 text-premium-pink font-bold text-2xl">•</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Marquee;
