'use client';

import React, { useState } from 'react';
import { ChevronDown, Globe, Shield, Sparkles, Headphones } from 'lucide-react';

const ValueProposition = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const benefits = [
        {
            title: 'Term Charter Experts',
            content: 'With decades of combined experience in luxury yacht charters, our team of experts ensures every detail of your voyage is meticulously planned and executed. From initial consultation to final disembarkation, we handle everything with precision and care.',
            icon: <Sparkles size={24} />
        },
        {
            title: 'Global Access, No Limits',
            content: 'Access over 2,000 luxury yachts across the world\'s most exclusive destinations. From the crystal-clear waters of the Caribbean to the stunning coastlines of the Mediterranean, we connect you with the finest vessels wherever your journey takes you.',
            icon: <Globe size={24} />
        },
        {
            title: 'Seamless, Stress-Free Planning',
            content: 'Our dedicated concierge team takes care of every aspect of your charter, from itinerary planning to provisioning and special requests. Experience true luxury with zero stress as we handle all the details, allowing you to focus on creating unforgettable memories.',
            icon: <Headphones size={24} />
        },
        {
            title: 'White-Glove Service',
            content: 'Experience unparalleled service that anticipates your every need. Our professional crew and support staff are trained to deliver the highest standards of hospitality, ensuring your comfort and satisfaction throughout your entire journey.',
            icon: <Sparkles size={24} />
        },
        {
            title: 'Safety & Quality Without Compromise',
            content: 'Every yacht in our fleet undergoes rigorous safety inspections and quality assessments. We partner only with vessels that meet the highest international standards, ensuring your peace of mind and absolute safety at sea.',
            icon: <Shield size={24} />
        },
        {
            title: 'Luxury Beyond the Yacht',
            content: 'Your charter experience extends far beyond the vessel itself. We curate exclusive experiences including fine dining, water sports, spa services, and access to private islands and exclusive venues, creating a truly immersive luxury lifestyle experience.',
            icon: <Sparkles size={24} />
        }
    ];

    return (
        <section className="py-50 lg:py-16 xll:py-100 bg-primary">
            <div className="containers">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Image */}
                    <div className="relative h-125 rounded-sm overflow-hidden">
                        <img
                            src="/images/yacht-service.webp"
                            alt="Luxury yacht deck"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Right Side - Accordion */}
                    <div>
                        <h2 className="font-semibold text-28 tab:text-4xl xll:text-5xl text-white mb-7 xll:mb-10">
                            Why PorterYachts?
                        </h2>
                        <div className="space-y-4">
                            {benefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className="border border-gray-200 rounded-lg overflow-hidden transition-all hover:shadow-md"
                                >
                                    <button
                                        className="w-full px-6 py-4 flex items-center justify-between text-left bg-white hover:bg-gray-50 transition-colors"
                                        onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                                    >
                                        <div className="flex items-center gap-3">
                                            {/* <div className="text-[#B89352]">
                                                {benefit.icon}
                                            </div> */}
                                            <span className={`font-semibold text-2xl ${openIndex === index ? 'text-[#000033]' : 'text-[#505a6a]'}`}>
                                                {benefit.title}
                                            </span>
                                        </div>
                                        <ChevronDown
                                            size={22}
                                            className={`text-[#B89352] transition-transform ${
                                                openIndex === index ? 'rotate-180' : ''
                                            }`}
                                        />
                                    </button>
                                    {openIndex === index && (
                                        <div className="px-6 py-4 bg-gray-50 text-gray-700 leading-relaxed text-lg">
                                            {benefit.content}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ValueProposition;
