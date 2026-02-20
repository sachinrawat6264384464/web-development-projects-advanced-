import React from 'react';

const Map = () => {
    return (
        <section id="contact" className="py-24 bg-[#ffffff] dark:bg-[#000000] transition-colors duration-500 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h3 className="text-premium-pink font-bold uppercase tracking-[0.3em] mb-2">Location</h3>
                    <h2 className="text-4xl md:text-5xl font-playfair font-bold text-premium-deep dark:text-white">Visit Our Sanctuary</h2>
                </div>

                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px] relative border-8 border-premium-grey dark:border-white/10" data-aos="zoom-in">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000!2d77.2167!3d28.6272!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM3JzM3LjkiTiA3N8KwMTMnMDAuMSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Salon Location"
                    ></iframe>

                    <div className="absolute bottom-8 left-8 bg-white/95 dark:bg-premium-deep/95 backdrop-blur-md p-8 rounded-3xl shadow-2xl max-w-sm hidden md:block">
                        <h4 className="font-bold text-xl text-premium-deep dark:text-white mb-2">Elite Salon Towers</h4>
                        <p className="text-gray-600 dark:text-white/60 mb-4">123 Luxury Lane, MG Road, New Delhi, 110001</p>
                        <p className="font-bold text-premium-pink">+91 98765 43210</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Map;
