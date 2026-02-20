import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
    {
        name: "Sneha Kapoor",
        rating: 5,
        text: "Absolutely loved the bridal makeup! The team is so professional and the ambiance is very calming.",
        date: "2 days ago"
    },
    {
        name: "Rajesh Kumar",
        rating: 4,
        text: "Great haircut and beard grooming services. Definitely coming back for the luxury facial next time.",
        date: "1 week ago"
    },
    {
        name: "Anjali Sharma",
        rating: 5,
        text: "The best spa experience I've had in a long time. The staff is well-trained and very polite.",
        date: "3 days ago"
    }
];

const Feedback = () => {
    return (
        <section id="feedback" className="py-24 bg-[#ffffff] dark:bg-[#000000] transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16" data-aos="fade-up">
                    <h3 className="text-premium-pink font-bold uppercase tracking-[0.3em] mb-2">Client Reviews</h3>
                    <h2 className="text-4xl md:text-5xl font-playfair font-bold text-premium-deep dark:text-white">What Our Guests Say</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="bg-premium-grey dark:bg-white/5 p-8 rounded-3xl relative shadow-xl hover:shadow-2xl transition-all"
                            data-aos="zoom-in"
                            data-aos-delay={index * 100}
                        >
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-premium-pink rounded-full flex items-center justify-center text-white shadow-lg">
                                <Quote size={24} fill="currentColor" />
                            </div>

                            <div className="flex gap-1 mb-4 text-yellow-500">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>

                            <p className="text-gray-700 dark:text-white/80 italic mb-6 leading-relaxed">
                                "{review.text}"
                            </p>

                            <div className="border-t border-gray-200 dark:border-white/10 pt-6 flex justify-between items-center">
                                <span className="font-bold text-premium-deep dark:text-white">{review.name}</span>
                                <span className="text-sm text-gray-500 dark:text-white/40">{review.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Feedback;
