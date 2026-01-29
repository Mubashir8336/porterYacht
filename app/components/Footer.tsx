'use client';

import React from 'react';
import { Linkedin, Instagram, Facebook, Phone, Mail, ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#000033] text-white">
            {/* Newsletter Section */}
            <section className="relative py-20 bg-cover bg-center" 
                     style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&q=80)' }}>
                <div className="absolute inset-0 bg-[#000033]/90"></div>
                <div className="relative z-10 containers">
                    <div className="max-w-2xl ml-auto">
                        <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-heading)] mb-4">
                            Keep in Touch
                        </h2>
                        <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                            Subscribe to our Newsletter
                        </h3>
                        <p className="text-gray-300 mb-6">
                            Stay up to date on the latest additions to our fleet, location showcases, and more.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Enter your email here"
                                className="flex-1 px-6 py-4 rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#B89352]"
                            />
                            <button
                                type="submit"
                                className="bg-[#000033] text-white px-8 py-4 rounded font-semibold hover:bg-[#000044] transition-colors flex items-center justify-center gap-2"
                            >
                                JOIN NOW
                                <ArrowRight size={20} />
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Main Footer */}
            <div className="containers py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
                    {/* Logo and Description */}
                    <div className="lg:col-span-2">
                        <h3 className="text-2xl font-bold font-[var(--font-heading)] mb-4">PORTERYACHTS</h3>
                        <p className="text-gray-300 mb-4">
                            THE ULTIMATE LUXURY ESCAPE. The world's finest yachts available for charter and purchase worldwide.
                        </p>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-gray-300">Follow us:</span>
                            <a href="#" className="hover:text-[#B89352] transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="hover:text-[#B89352] transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="hover:text-[#B89352] transition-colors">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Locations */}
                    <div>
                        <h4 className="font-semibold mb-4 text-lg">Locations</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Miami</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Chicago</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Hamptons</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Nassau</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Amalfi Coast</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">South of France</a></li>
                        </ul>
                    </div>

                    {/* Brands */}
                    <div>
                        <h4 className="font-semibold mb-4 text-lg">Brands</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Azimut</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Sunseeker</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Ferretti</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Sanlorenzo</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Benetti</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Prestige</a></li>
                        </ul>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="font-semibold mb-4 text-lg">Navigation</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">FAQs</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">P3 Jobs</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">PorterGL</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">PorterLifestyle</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-[#B89352] transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="border-t border-gray-700 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex flex-col md:flex-row items-center gap-6 text-gray-300">
                            <div className="flex items-center gap-2">
                                <Phone size={18} />
                                <span>+1 (854) 715-2723</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail size={18} />
                                <span>charters@porteryachts.com</span>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm">
                            © 2026 PorterYachts®. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
