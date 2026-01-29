'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

const ChatButton = () => {
    return (
        <button className="fixed bottom-8 right-8 z-50 bg-[#B89352] text-white rounded-full p-4 shadow-2xl hover:bg-[#A68242] transition-all hover:scale-110">
            <MessageCircle size={24} />
            <span className="sr-only">Chat With Us 24/7</span>
        </button>
    );
};

export default ChatButton;
