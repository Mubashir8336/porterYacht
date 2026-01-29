'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

const Navbar = () => {
    const [isChartersOpen, setIsChartersOpen] = useState(false);
    const [isCompanyOpen, setIsCompanyOpen] = useState(false);
    const [isMultiDayOpen, setIsMultiDayOpen] = useState(false);
    const [selected, setSelected] = useState<string>('PorterYachts');

    return (
        <nav className="absolute top-0 left-0 right-0 z-50">
            <div className="containers">
                <div className="py-10 lg:py-4 flex lg:items-center justify-between gap-5 max-lg:flex-col z-100">
                    {/* Navigation Links */}
                    <ul className="hidden md:flex items-center space-x-8 text-white font-medium">
                        <li className="relative">
                            <a
                                href="#"
                                onClick={() => setSelected('PorterYachts')}
                                className={`text-white ${selected === 'PorterYachts' ? 'relative pb-2 after:content-["\""] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-white' : ''}`}
                            >
                                PorterYachts
                            </a>
                        </li>

                        <li className="relative">
                            <button
                                className={`flex items-center gap-1 text-white ${selected === 'Charters' ? 'relative pb-2 after:content-["\""] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-white' : ''}`}
                                onClick={() => { setIsChartersOpen(!isChartersOpen); setIsCompanyOpen(false); setIsMultiDayOpen(false); setSelected('Charters'); }}
                                aria-expanded={isChartersOpen}
                            >
                                Charters
                                <ChevronDown size={22} />
                            </button>
                            {isChartersOpen && (
                                <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg p-6 min-w-80">
                                    {/* Multi-Day Yacht Charter with submenu (toggle on click) */}
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={() => setIsMultiDayOpen(!isMultiDayOpen)}
                                            className={`py-2 border-b border-light_grey flex items-center justify-between w-full px-4 text-gray-800 ${isMultiDayOpen ? 'bg-gray-100' : ''}`}
                                        >
                                            <span>Multi-Day Yacht Charter</span>
                                            <ChevronRight size={22} className="text-gray-800" />
                                        </button>
                                        {isMultiDayOpen && (
                                            <div className="absolute left-full top-0 ml-2 bg-white shadow-lg rounded-lg p-6 min-w-70">
                                                <a
                                                    href="#"
                                                    onClick={() => { setSelected('3 Day Yacht Charter'); setIsChartersOpen(false); setIsMultiDayOpen(false); }}
                                                    className="py-2 border-b border-light_grey flex items-center justify-between px-4 hover:bg-gray-100 text-gray-800"
                                                >
                                                    <span>3 Day Yacht Charter</span>
                                                    <ChevronRight size={22} className="text-gray-800" />
                                                </a>
                                                <a
                                                    href="#"
                                                    onClick={() => { setSelected('5 Day Yacht Charter'); setIsChartersOpen(false); setIsMultiDayOpen(false); }}
                                                    className="py-2 border-b border-light_grey flex items-center justify-between px-4 hover:bg-gray-100 text-gray-800"
                                                >
                                                    <span>5 Day Yacht Charter</span>
                                                    <ChevronRight size={22} className="text-gray-800" />
                                                </a>
                                                <a
                                                    href="#"
                                                    onClick={() => { setSelected('7 Day Yacht Charter'); setIsChartersOpen(false); setIsMultiDayOpen(false); }}
                                                    className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-100 text-gray-800"
                                                >
                                                    <span>7 Day Yacht Charter</span>
                                                    <ChevronRight size={22} className="text-gray-800" />
                                                </a>
                                            </div>
                                        )}
                                    </div>

                                    {/* Day Yacht Charter */}
                                    <a
                                        href="#"
                                        onClick={() => { setSelected('Day Yacht Charter'); setIsChartersOpen(false); setIsMultiDayOpen(false); }}
                                        className="py-2 border-b border-light_grey flex items-center justify-between px-4 hover:bg-gray-100 text-gray-800"
                                    >
                                        <span>Day Yacht Charter</span>
                                        <ChevronRight size={22} className="text-gray-800" />
                                    </a>

                                    {/* Private Jet Charters */}
                                    <a
                                        href="#"
                                        onClick={() => { setSelected('Private Jet Charters'); setIsChartersOpen(false); setIsMultiDayOpen(false); }}
                                        className="py-2 border-b border-light_grey  flex items-center justify-between px-4 hover:bg-gray-100 text-gray-800"
                                    >
                                        <span>Private Jet Charters</span>
                                        <ChevronRight size={22} className="text-gray-800" />
                                    </a>

                                    {/* Elite Lifestyle Curation */}
                                    <a
                                        href="#"
                                        onClick={() => { setSelected('Elite Lifestyle Curation'); setIsChartersOpen(false); setIsMultiDayOpen(false); }}
                                        className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-100 text-gray-800"
                                    >
                                        <span>Elite Lifestyle Curation</span>
                                        <ChevronRight size={22} className="text-gray-800" />
                                    </a>
                                </div>
                            )}
                        </li>

                        <li className="relative">
                            <a
                                href="#"
                                onClick={() => setSelected('Locations')}
                                className={`text-white ${selected === 'Locations' ? 'relative pb-2 after:content-["\""] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-white' : ''}`}
                            >
                                Locations
                            </a>
                        </li>

                        <li className="relative">
                            <button
                                className={`flex items-center gap-1 text-white ${selected === 'Company' ? 'relative pb-2 after:content-["\""] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-white' : ''}`}
                                onClick={() => { setIsCompanyOpen(!isCompanyOpen); setIsChartersOpen(false); setSelected('Company'); }}
                                aria-expanded={isCompanyOpen}
                            >
                                Company
                                <ChevronDown size={22} />
                            </button>
                            {isCompanyOpen && (
                                <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded py-2 min-w-50">
                                    <a href="#" onClick={() => { setSelected('About Us'); setIsCompanyOpen(false); }} className="block px-4 py-2 hover:bg-gray-100">About Us</a>
                                    <a href="#" onClick={() => { setSelected('Contact Us'); setIsCompanyOpen(false); }} className="block px-4 py-2 hover:bg-gray-100">Contact Us</a>
                                </div>
                            )}
                        </li>

                        <li className="relative">
                            <a
                                href="#"
                                onClick={() => setSelected('P3 Job')}
                                className={`text-white ${selected === 'P3 Job' ? 'relative pb-2 after:content-["\""] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-white' : ''}`}
                            >
                                P3 Job
                            </a>
                        </li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-[#000033]">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h22M4 12h22M4 18h22" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
