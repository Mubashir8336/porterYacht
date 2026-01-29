"use client";

import React from "react";
import Image from "next/image";
import { Linkedin, Instagram, Facebook, Phone, Mail } from 'lucide-react';

const TopBanner = () => {
    return (
        <header className="bg-black text-white py-3">
            <div className="containers flex flex-col md:flex-row justify-between items-center gap-4">
                {/* Social Icons */}
                <div className="flex items-center space-x-4">
                    <a href="#" className="p-2 rounded-lg border border-white/20 bg-white/3 hover:border-[#B89352] transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <a href="#" className="p-2 rounded-lg border border-white/20 bg-white/3 hover:border-[#B89352] transition-colors">
                        <Instagram size={20} />
                    </a>
                    <a href="#" className="p-2 rounded-lg border border-white/20 bg-white/3 hover:border-[#B89352] transition-colors">
                        <Facebook size={20} />
                    </a>
                </div>

                {/* Logo */}
                <div className="flex items-center justify-center">
                    <Image src="/images/logo-white1.svg" alt="Porter Yachts" width={180} height={40} className="object-contain" />
                </div>

                {/* Contact and CTA */}
                <div className="flex flex-col md:flex-row items-center gap-3 md:gap-4">
                    <div className="flex items-center gap-2 text-base">
                        <Phone size={16} />
                        <span className="hidden sm:inline">+1 (854) 715-2723</span>
                    </div>
                    <div className="flex items-center gap-2 text-base">
                        <Mail size={16} />
                        <span className="hidden sm:inline">charters@porteryachts.com</span>
                    </div>
                    <button className="py-5 gap-2 tab:h-[50px] transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 uppercase bg-gold border border-white border-solid rounded-none hover:bg-gold/90  px-4 text-base text-white font-semibold whitespace-nowrap flex items-center justify-center">
                        BOOK NOW
                    </button>
            </div>
            </div>
        </header>
    );
};

export default TopBanner;
