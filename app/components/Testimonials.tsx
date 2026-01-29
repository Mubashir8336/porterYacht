'use client';

import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Alejandro Vargas',
            location: 'Miami, Florida',
            quote: 'PorterYachts exceeded all our expectations. The attention to detail, the impeccable service, and the stunning vessel made our celebration unforgettable. Every moment was perfectly orchestrated.',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80'
        },
        {
            name: 'Lina Moreau',
            location: 'Split, Croatia',
            quote: 'Our Mediterranean charter was absolutely magical. The crew was professional, the yacht was pristine, and the itinerary was perfectly tailored to our preferences. We felt like royalty throughout the entire journey.',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80'
        },
        {
            name: 'Marcus Caldwell',
            location: 'Providenciales, Turks and Caicos',
            quote: 'From the initial consultation to the final farewell, PorterYachts delivered an exceptional experience. The level of service and luxury is unmatched. We\'ve already booked our next charter with them.',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80'
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="containers">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold font-[var(--font-heading)] text-[#000033] mb-4">
                        Our Standard: Excellence
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Our clients expect the extraordinary. We deliver it - consistently, and without compromise.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg p-8 shadow-md hover:shadow-xl transition-all duration-300"
                        >
                            <div className="flex justify-center mb-4">
                                <Quote size={48} className="text-[#B89352]" />
                            </div>
                            <p className="text-gray-700 mb-6 leading-relaxed italic">
                                "{testimonial.quote}"
                            </p>
                            <div className="flex justify-center mb-4">
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            size={20}
                                            className="fill-[#B89352] text-[#B89352]"
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div>
                                    <p className="font-semibold text-[#000033]">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">Chartered in {testimonial.location}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center gap-2 mt-8">
                    {[...Array(3)].map((_, i) => (
                        <div
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                                i === 0 ? 'bg-[#B89352]' : 'bg-gray-300'
                            }`}
                        ></div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
