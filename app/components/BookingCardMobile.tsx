'use client';

import React, { useState } from 'react';
import { Search, MapPin, Clock, Calendar, Users, DollarSign, ChevronDown } from 'lucide-react';

const BookingCardMobile = () => {
    const [charterType, setCharterType] = useState('day');
    const [formData, setFormData] = useState({
        location: '',
        duration: '',
        date: '',
        numberOfPassengers: '',
        budget: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage(null);

        // Validate form
        if (!formData.location || formData.location === 'Pick Your Location') {
            setSubmitMessage({ type: 'error', text: 'Please select a location' });
            setIsSubmitting(false);
            return;
        }

        if (!formData.duration || formData.duration === 'Select Duration') {
            setSubmitMessage({ type: 'error', text: 'Please select a duration' });
            setIsSubmitting(false);
            return;
        }

        if (!formData.date) {
            setSubmitMessage({ type: 'error', text: 'Please select a date' });
            setIsSubmitting(false);
            return;
        }

        if (!formData.numberOfPassengers || formData.numberOfPassengers === 'Select Passengers') {
            setSubmitMessage({ type: 'error', text: 'Please select number of passengers' });
            setIsSubmitting(false);
            return;
        }

        if (!formData.budget || formData.budget === 'Select Budget') {
            setSubmitMessage({ type: 'error', text: 'Please select a budget' });
            setIsSubmitting(false);
            return;
        }

        try {
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    charterType,
                    location: formData.location,
                    duration: formData.duration,
                    date: formData.date,
                    numberOfPassengers: formData.numberOfPassengers === '10+' ? 10 : parseInt(formData.numberOfPassengers),
                    budget: formData.budget,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setSubmitMessage({ type: 'success', text: 'Booking submitted successfully!' });
                // Reset form
                setFormData({
                    location: '',
                    duration: '',
                    date: '',
                    numberOfPassengers: '',
                    budget: '',
                });
                setCharterType('day');
            } else {
                setSubmitMessage({ type: 'error', text: data.error || 'Failed to submit booking' });
            }
        } catch (error) {
            console.error('Error submitting booking:', error);
            setSubmitMessage({ type: 'error', text: 'An error occurred. Please try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="lg:hidden bg-white rounded-lg shadow-2xl p-6 mx-4 -mt-32 relative z-20 mb-8">
            <div className="bg-[#B89352] text-white px-4 py-2 rounded-t-lg -mt-6 mx-6 mb-4">
                <h3 className="font-bold text-center">2,000+ Yachts for Charter Worldwide</h3>
            </div>
            
            {/* Radio Buttons */}
            <div className="flex gap-4 mb-6">
                <label className="flex items-center cursor-pointer">
                    <input
                        type="radio"
                        name="charterTypeMobile"
                        value="day"
                        checked={charterType === 'day'}
                        onChange={(e) => setCharterType(e.target.value)}
                        className="mr-2 accent-[#B89352]"
                    />
                    <span className="text-sm font-medium">Day Charter</span>
                </label>
                <label className="flex items-center cursor-pointer">
                    <input
                        type="radio"
                        name="charterTypeMobile"
                        value="multi"
                        checked={charterType === 'multi'}
                        onChange={(e) => setCharterType(e.target.value)}
                        className="mr-2 accent-[#B89352]"
                    />
                    <span className="text-sm font-medium">Multi-Day Yacht Charter</span>
                </label>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <MapPin size={18} className="text-gray-600" />
                        LOCATION
                    </label>
                    <div className="relative">
                        <select
                            name="location"
                            value={formData.location}
                            onChange={handleInputChange}
                            className="w-full border border-gray-300 rounded px-4 py-3 pl-10 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-[#B89352] bg-white"
                            required
                        >
                            <option value="">Pick Your Location</option>
                            <option value="Miami, FL">Miami, FL</option>
                            <option value="Chicago, IL">Chicago, IL</option>
                            <option value="The Hamptons, NY">The Hamptons, NY</option>
                            <option value="Nassau, Bahamas">Nassau, Bahamas</option>
                            <option value="Amalfi Coast, Italy">Amalfi Coast, Italy</option>
                            <option value="Mykonos, Greece">Mykonos, Greece</option>
                        </select>
                        <MapPin size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                        <ChevronDown size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>

                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <Clock size={18} className="text-gray-600" />
                        DURATION
                    </label>
                    <div className="relative">
                        <select
                            name="duration"
                            value={formData.duration}
                            onChange={handleInputChange}
                            className="w-full border border-gray-300 rounded px-4 py-3 pl-10 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-[#B89352] bg-white"
                            required
                        >
                            <option value="">Select Duration</option>
                            <option value="4 hours">4 hours</option>
                            <option value="8 hours">8 hours</option>
                            <option value="12 hours">12 hours</option>
                            <option value="24 hours">24 hours</option>
                            <option value="Multi-day">Multi-day</option>
                        </select>
                        <Clock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                        <ChevronDown size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>

                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <Calendar size={18} className="text-gray-600" />
                        DATE
                    </label>
                    <div className="relative">
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            placeholder="Select Date"
                            className="w-full border border-gray-300 rounded px-4 py-3 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-[#B89352]"
                            required
                        />
                        <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                        <Calendar size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>

                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <Users size={18} className="text-gray-600" />
                        NUMBER OF PASSENGERS
                    </label>
                    <div className="relative">
                        <select
                            name="numberOfPassengers"
                            value={formData.numberOfPassengers}
                            onChange={handleInputChange}
                            className="w-full border border-gray-300 rounded px-4 py-3 pl-10 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-[#B89352] bg-white"
                            required
                        >
                            <option value="">Select Passengers</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                            <option value="5">5</option>
                            <option value="6">6</option>
                            <option value="7">7</option>
                            <option value="8">8</option>
                            <option value="9">9</option>
                            <option value="10">10</option>
                            <option value="10+">10+</option>
                        </select>
                        <Users size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                        <ChevronDown size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>

                <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                        <DollarSign size={18} className="text-gray-600" />
                        BUDGET
                    </label>
                    <div className="relative">
                        <select
                            name="budget"
                            value={formData.budget}
                            onChange={handleInputChange}
                            className="w-full border border-gray-300 rounded px-4 py-3 pl-10 pr-10 appearance-none focus:outline-none focus:ring-2 focus:ring-[#B89352] bg-white"
                            required
                        >
                            <option value="">Select Budget</option>
                            <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                            <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                            <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                            <option value="$50,000+">$50,000+</option>
                        </select>
                        <DollarSign size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                        <ChevronDown size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>

                {submitMessage && (
                    <div
                        className={`p-3 rounded ${
                            submitMessage.type === 'success'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                        }`}
                    >
                        {submitMessage.text}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#000033] text-white py-4 rounded font-semibold hover:bg-[#000044] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Search size={20} />
                    {isSubmitting ? 'Submitting...' : 'SEARCH'}
                </button>
            </form>
        </div>
    );
};

export default BookingCardMobile;
