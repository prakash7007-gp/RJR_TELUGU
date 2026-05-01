"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
    {
        image: "/images/RJR. 6.jpg",
        title: "ఆరోగ్యమే మహాభాగ్యం",
        highlight: "సిద్ధ వైద్యం",
        desc: "ప్రకృతి ప్రసాదించిన అద్భుత మూలికలతో మీ సంపూర్ణ ఆరోగ్యానికి భరోసా.",
        cta: "అపాయింట్‌మెంట్ బుక్ చేయండి",
        link: "/contact"
    },
    {
        image: "/images/RJR. 38.jpg",
        title: "నమ్మకమైన చికిత్స",
        highlight: "ఆయుర్వేద శక్తి",
        desc: "వందల ఏళ్ల నాటి ప్రాచీన వైద్య విధానాలతో శాశ్వత నివారణ.",
        cta: "చికిత్సలు చూడండి",
        link: "/treatments"
    },
    {
        image: "/images/RJR. 81.jpg",
        title: "సర్వ రోగ నివారిణి",
        highlight: "ప్రకృతి చికిత్స",
        desc: "మీ శరీర తత్వానికి అనుగుణంగా అందించే వ్యక్తిగత వైద్య సేవలు.",
        cta: "మమ్మల్ని సంప్రదించండి",
        link: "/contact"
    },
    {
        image: "/images/RJR. 88.jpg",
        title: "జీవితం మారుతుంది",
        highlight: "మూలికా వైభవం",
        desc: "అధునాతన పరిశోధనలు మరియు సాంప్రదాయ అనుభవాల కలయిక.",
        cta: "మరింత తెలుసుకోండి",
        link: "/about"
    },
    {
        image: "/images/RJR. 111.jpg",
        title: "ప్రశాంతమైన మనస్సు",
        highlight: "సంపూర్ణ ఆరోగ్యం",
        desc: "శరీరం మరియు మనస్సును సమతుల్యం చేసే విశిష్ట చికిత్సా పద్ధతులు.",
        cta: "అపాయింట్‌మెంట్",
        link: "/contact"
    },
    {
        image: "/images/RJR. 114.jpg",
        title: "మెరుగైన భవిష్యత్తు",
        highlight: "వారసత్వ వైద్యం",
        desc: "ఐదు తరాల అనుభవంతో మీ ఆరోగ్య పరిరక్షణే మా లక్ష్యం.",
        cta: "మా గురించి",
        link: "/about"
    },
    {
        image: "/images/RJR. 147.jpg",
        title: "విశ్వసనీయతకు మారుపేరు",
        highlight: "RJR హాస్పిటల్స్",
        desc: "దక్షిణ భారతదేశంలోనే అతిపెద్ద మూలికా వైద్యశాల నెట్‌వర్క్.",
        cta: "సంప్రదించండి",
        link: "/contact"
    }
];


export default function Hero() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const next = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <section className="relative h-[80vh] md:h-[85vh] w-full overflow-hidden bg-black">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0 z-0"
                >
                    <div className="absolute inset-0 bg-gradient-to-l from-primary-950/80 via-primary-900/40 to-transparent z-10" />
                    <img
                        src={slides[current].image}
                        alt="Slider"
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            </AnimatePresence>

            <div className="container mx-auto px-4 h-full relative z-20 flex items-center justify-end">
                <div className="max-w-4xl text-right">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -30, opacity: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="inline-block px-4 py-1.5 bg-primary text-white rounded-full text-sm font-bold uppercase tracking-widest mb-6 shadow-lg shadow-primary/30">
                                🌿 1874 నుండి
                            </div>
                            <h1 className="text-5xl md:text-8xl font-black text-white mb-6 leading-[1.5]">
                                {slides[current].title} <br />
                                <span className="text-white bg-clip-text leading-loose">
                                    {slides[current].highlight}
                                </span>
                            </h1>
                            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl leading-loose font-medium ml-auto">
                                {slides[current].desc}
                            </p>
                            <div className="flex flex-col md:flex-row gap-5 justify-end">
                                <Link
                                    href={slides[current].link}
                                    className="px-10 py-5 bg-white text-primary rounded-full font-black text-lg hover:bg-secondary transition-all shadow-xl hover:-translate-y-1 text-center"
                                >
                                    {slides[current].cta}
                                </Link>
                                <Link
                                    href="/about"
                                    className="px-10 py-5 bg-transparent text-white border-2 border-white/30 rounded-full font-black text-lg hover:bg-white/10 transition-all text-center"
                                >
                                    మరింత తెలుసుకోండి
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Navigation Arrows */}
            <div className="absolute bottom-12 right-12 z-30 hidden md:flex gap-4">
                <button
                    onClick={prev}
                    className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all group"
                >
                    <ChevronLeft size={28} className="group-hover:-translate-x-1 transition-transform" />
                </button>
                <button
                    onClick={next}
                    className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-primary transition-all group"
                >
                    <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            {/* Slider Dots */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-3">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`h-2 transition-all duration-500 rounded-full ${current === i ? 'w-12 bg-secondary' : 'w-2 bg-white/40'}`}
                    />
                ))}
            </div>
        </section>
    );
}
