import React from "react";
import TopBanner from "./components/TopBanner";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import BookingCard from "./components/BookingCard";
import BookingCardMobile from "./components/BookingCardMobile";
import ValueProposition from "./components/ValueProposition";
import FeaturedYachts from "./components/FeaturedYachts";
import ExclusiveLocations from "./components/ExclusiveLocations";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import ChatButton from "./components/ChatButton";

export default function Home() {
  return (
    <>
      <TopBanner />
      <main className="relative">
        <div className="relative">
          <HeroSection />
          <BookingCard />
          <BookingCardMobile />
        </div>
        <ValueProposition />
        <FeaturedYachts />
        <ExclusiveLocations />
        <Testimonials />
        <Footer />
        <ChatButton />
      </main>
    </>
  );
}
