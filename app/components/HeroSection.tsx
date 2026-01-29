'use client';

import React from 'react';
import Navbar from './Navbar';

const HeroSection = () => {
    return (
        <section className="relative hero-image w-full min-h-screen flex items-center bg-cover bg-center pt-24" 
                 style={{  backgroundImage: "url('/images/yacht.webp')" }}>
            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-[#000033]/80 to-[#000033]/40 xll:h-fit pb-6 pt-5 sm:pt-24"></div>
              <Navbar />
            {/* Content */}
            <div className="relative z-10 containers w-full">
                <div className="grid md:grid-cols-2 gap-8 items-center lg:pr-105">
                    {/* Left Side - Headline */}
            
                    <div className="text-white space-y-6">
                        {/* <p className="text-white text-[13px] lg:text-base xll:text-lg mb-5 lg:mb-10 xll:mb-20">Welcome to the Porter Luxury Ecosystem:<strong> Sea</strong>. Air. Land.</p> */}
                        <h1 className="text-white text-28 xl:text-34 xll:text-[55px] font-bold mb-3 lg:mb-6">
                            Private Yacht Rentals, Luxury at Sea, Tailored to You
                        </h1>
                        <p className="text-white tab:text-base xll:text-2xl text-sm leading-relaxed max-w-2xl">
                            Escape the ordinary with a curated charter experience aboard the world's most exclusive yachts. 
                            Whether it's a day of indulgence or a week of discovery, we'll take you beyond the horizon in effortless style.
                        </p>
                        <div className="flex max-sm:flex-col items-center gap-2.5 tab:gap-4 mt-5 tab:mt-50 max-w-137.5">
                            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap tab:h-[50px] h-15 transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-white hover:text-white border hover:border-white duration-150 font-semibold text-sm tab:text-base xll:text-lg px-4! tab:px-7! py-2.5! text-[#183170] max-xll:h-12! uppercase hover:bg-gold max-sm:w-full">
                                MULTI-DAY YACHT CHARTER
                            </button>
                            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap tab:h-[50px] h-15 transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-light_grey bg-transparent font-semibold hover:bg-gold text-sm tab:text-base xll:text-lg px-4! tab:px-7! py-2.5! max-xll:h-12! uppercase max-sm:w-full">
                                DAY YACHT CHARTER
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
