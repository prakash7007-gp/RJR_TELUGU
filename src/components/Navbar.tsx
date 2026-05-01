"use client";

import Link from 'next/link';
import { Menu, X, PhoneCall, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopBar from './TopBar';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Top Bar */}
            <div className="relative z-50">
                <TopBar />
            </div>

            <div className={`sticky top-0 z-50 w-full transition-all duration-300 bg-white border-b border-gray-100 ${scrolled ? 'shadow-md py-2' : 'py-3'}`}>
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-3">
                        <img
                            src="/images/logo.png"
                            alt="RJR Herbal Hospitals"
                            className="h-14 md:h-[4.5rem] w-auto transition-all"
                        />
                        <div className="flex flex-col">
                            <span className="text-2xl font-black text-primary">
                                RJR <span className="text-primary">HERBAL HOSPITALS</span>
                            </span>
                            <span className="text-[15px] font-bold uppercase tracking-black text-gray-500 mt-0.5">
                                1874 నుండి
                            </span>
                        </div>
                    </Link>


                    {/* Desktop Nav */}
                    <nav className="hidden xl:block">
                        <ul className="flex items-center gap-6 font-black text-[13px] uppercase tracking-wider text-gray-700">
                            <li><Link href="/" className="hover:text-primary transition-colors whitespace-nowrap py-2 border-b-2 border-transparent hover:border-primary">హోమ్</Link></li>
                            <li><Link href="/about" className="hover:text-primary transition-colors whitespace-nowrap py-2 border-b-2 border-transparent hover:border-primary">మా గురించి</Link></li>
                            <li><Link href="/treatments" className="hover:text-primary transition-colors whitespace-nowrap py-2 border-b-2 border-transparent hover:border-primary">చికిత్సలు</Link></li>
                            <li><Link href="/ipd" className="hover:text-primary transition-colors whitespace-nowrap py-2 border-b-2 border-transparent hover:border-primary">IPD</Link></li>
                            <li><Link href="/therapies" className="hover:text-primary transition-colors whitespace-nowrap py-2 border-b-2 border-transparent hover:border-primary">థెరపీలు</Link></li>
                            <li><Link href="/branches" className="hover:text-primary transition-colors whitespace-nowrap py-2 border-b-2 border-transparent hover:border-primary">శాఖలు</Link></li>
                            <li><Link href="/gallery" className="hover:text-primary transition-colors whitespace-nowrap py-2 border-b-2 border-transparent hover:border-primary">గ్యాలరీ</Link></li>
                            <li><Link href="/quality-testing-lab" className="hover:text-primary transition-colors whitespace-nowrap py-2 border-b-2 border-transparent hover:border-primary">లాబ్</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors whitespace-nowrap py-2 border-b-2 border-transparent hover:border-primary">సంప్రదించండి</Link></li>
                        </ul>
                    </nav>

                    <div className="flex items-center gap-4">
                        <Link href="/appointment" className="hidden lg:flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-bold text-[10px] uppercase tracking-widest hover:opacity-80 transition-all shadow-lg hover:shadow-secondary/20">
                            <span className='text-gray-700'>అపాయింట్‌మెంట్ బుక్ చేసుకోండి</span>
                        </Link>

                        {/* Mobile Menu Button */}
                        <button className="xl:hidden p-2 text-gray-800 hover:bg-gray-100 rounded-lg transition-colors" onClick={() => setIsOpen(true)}>
                            <Menu size={32} strokeWidth={2.5} />
                        </button>
                    </div>
                </div>

                {/* Mobile Nav Sidebar */}
                <AnimatePresence>
                    {isOpen && (
                        <>
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsOpen(false)}
                                className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm xl:hidden"
                            />

                            {/* Sidebar */}
                            <motion.div
                                initial={{ x: "100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "100%" }}
                                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                className="fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-[70] shadow-2xl xl:hidden flex flex-col"
                            >
                                {/* Header */}
                                <div className="p-6 flex items-center justify-between border-b border-gray-100">
                                    <div className="flex flex-col">
                                        <span className="text-xl font-black text-primary">RJR HERBAL</span>
                                        <span className="text-[10px] font-bold uppercase text-gray-400">1874 నుండి</span>
                                    </div>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="p-2 rounded-full hover:bg-secondary/10 text-gray-500 hover:text-primary transition-colors"
                                    >
                                        <X size={28} />
                                    </button>
                                </div>

                                {/* Menu Items */}
                                <div className="flex-1 overflow-y-auto p-6">
                                    <nav className="flex flex-col gap-2">
                                        {[
                                            { href: "/", label: "హోమ్", en: "Home" },
                                            { href: "/about", label: "మా గురించి", en: "About Us" },
                                            { href: "/treatments", label: "చికిత్సలు", en: "Treatments" },
                                            { href: "/therapies", label: "థెరపీలు", en: "Therapies" },
                                            { href: "/ipd", label: "IPD సేవలు", en: "IPD Services" },
                                            { href: "/branches", label: "శాఖలు", en: "Our Branches" },
                                            { href: "/gallery", label: "గ్యాలరీ", en: "Gallery" },
                                            { href: "/quality-testing-lab", label: "లాబ్", en: "Quality Check" },
                                            { href: "/contact", label: "సంప్రదించండి", en: "Contact Us" },
                                        ].map((link, i) => (
                                            <Link
                                                key={i}
                                                href={link.href}
                                                onClick={() => setIsOpen(false)}
                                                className="group flex items-center justify-between p-4 rounded-2xl hover:bg-secondary/10 transition-all border border-transparent hover:border-secondary/20"
                                            >
                                                <div>
                                                    <div className="font-black text-gray-800 text-lg group-hover:text-primary transition-colors">{link.label}</div>
                                                    <div className="text-[10px] uppercase font-black tracking-widest text-gray-400 group-hover:text-secondary">{link.en}</div>
                                                </div>
                                                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-all">
                                                    <ChevronRight size={16} />
                                                </div>
                                            </Link>
                                        ))}
                                    </nav>
                                </div>

                                {/* Footer / CTA */}
                                <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                                    <Link
                                        href="/appointment"
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center justify-center gap-3 w-full bg-primary text-white py-4 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-secondary/20 active:scale-95 transition-all mb-4 hover:opacity-80"
                                    >
                                        <PhoneCall size={18} />
                                        <span>అపాయింట్‌మెంట్ బుక్ చేసుకోండి</span>
                                    </Link>
                                    <p className="text-center text-[10px] font-bold text-gray-400">
                                        &copy; 2024 RJR Herbal Hospitals
                                    </p>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
}
