'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

const ExclusiveLocations = () => {
    const locations = [
        {
            name: 'Miami, FL',
            image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&q=80'
        },
        {
            name: 'The Hamptons, NY',
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80'
        },
        {
            name: 'Nassau, Bahamas',
            image: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73a6e?w=600&q=80'
        },
        {
            name: 'Amalfi Coast, Italy',
            image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=600&q=80'
        },
        {
            name: 'Mykonos, Greece',
            image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80'
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="containers">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold font-[var(--font-heading)] text-[#000033] mb-4">
                        Exclusive Locations
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Experience the world's finest locations with the comfort and privacy of your own luxury yacht.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {locations.map((location, index) => (
                        <div
                            key={index}
                            className="relative h-64 rounded-lg overflow-hidden group cursor-pointer"
                        >
                            <img
                                src={location.image}
                                alt={location.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <h3 className="text-2xl font-bold font-[var(--font-heading)] text-white">
                                    {location.name}
                                </h3>
                            </div>
                        </div>
                    ))}

                    {/* Browse All Locations Card */}
                    <div className="relative h-64 rounded-lg overflow-hidden bg-gradient-to-br from-[#000033] to-[#000044] flex items-center justify-center group cursor-pointer">
                        <div className="text-center p-6">
                            <h3 className="text-2xl font-bold font-[var(--font-heading)] text-white mb-4">
                                Browse All Locations
                            </h3>
                            <button className="bg-[#B89352] text-white px-8 py-3 rounded font-semibold hover:bg-[#A68242] transition-colors flex items-center gap-2 mx-auto">
                                EXPLORE NOW
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExclusiveLocations;
