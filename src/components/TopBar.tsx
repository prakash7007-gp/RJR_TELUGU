"use client";

import { Mail, Phone, Clock, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import Link from 'next/link';

export default function TopBar() {
    return (
        <div className="bg-primary text-white py-2.5 text-[11px] font-medium tracking-wider hidden lg:block border-b border-primary/50">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <a href="tel:+917871111115" className="flex items-center gap-2 hover:text-secondary transition-colors">
                        <Phone size={13} strokeWidth={2.5} />
                        <span>+91 78711 11115</span>
                    </a>
                    <a href="mailto:care@care@rjrherbalhospitals.com" className="flex items-center gap-2 hover:text-secondary transition-colors">
                        <Mail size={13} strokeWidth={2.5} />
                        <span>care@rjrherbalhospitals.com</span>
                    </a>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-white/80">
                        <Clock size={13} strokeWidth={2.5} />
                        <span>9:00 AM – 7:00 PM</span>
                    </div>
                    {/* Social Icons */}
                    <div className="flex items-center gap-3 pl-6 border-l border-primary/50">
                        <Link href="https://facebook.com" className="hover:text-secondary transition-colors"><Facebook size={14} /></Link>
                        <Link href="https://instagram.com" className="hover:text-secondary transition-colors"><Instagram size={14} /></Link>
                        <Link href="https://youtube.com" className="hover:text-secondary transition-colors"><Youtube size={14} /></Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
