'use client';

import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

interface Yacht {
    _id: string;
    id: string;
    name: string;
    location: string;
    price: string;
    image: string;
}

const FeaturedYachts = () => {
    const [yachts, setYachts] = useState<Yacht[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchYachts = async () => {
            try {
                const response = await fetch('/api/yachts');
                const data = await response.json();
                if (data.success && data.yachts) {
                    setYachts(data.yachts);
                }
            } catch (error) {
                console.error('Error fetching yachts:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchYachts();
    }, []);

    return (
        <section className="py-20 bg-gray-50">
            <div className="containers">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold font-[var(--font-heading)] text-[#000033] mb-4">
                        Featured Yachts
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Our curated fleet of luxury yachts delivers unmatched elegance and comfort.
                    </p>
                </div>

                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#B89352] mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading yachts...</p>
                    </div>
                ) : yachts.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600">No yachts available at the moment.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {yachts.map((yacht) => (
                            <div
                                key={yacht._id}
                                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={yacht.image}
                                        alt={yacht.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80';
                                        }}
                                    />
                                    <div className="absolute top-4 left-4 bg-[#B89352] text-white px-3 py-1 rounded text-sm font-semibold">
                                        Featured
                                    </div>
                                    <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded text-sm">
                                        ID: {yacht.id}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <p className="text-sm text-gray-500 mb-2">{yacht.location}</p>
                                    <h3 className="text-2xl font-bold font-[var(--font-heading)] text-[#000033] mb-3">
                                        {yacht.name}
                                    </h3>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-500">Starting from</p>
                                            <p className="text-2xl font-bold text-[#B89352]">{yacht.price}</p>
                                            <p className="text-xs text-gray-500">per 8 hours</p>
                                        </div>
                                        <button className="bg-[#000033] text-white px-6 py-2 rounded hover:bg-[#000044] transition-colors">
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="text-center mt-12">
                    <button className="bg-[#B89352] text-white px-8 py-4 rounded font-semibold text-lg hover:bg-[#A68242] transition-colors">
                        VIEW MORE
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedYachts;
