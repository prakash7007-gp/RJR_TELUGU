"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

// Color mapping - strictly using brand colors
const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; bgHover: string; text: string; textHover: string }> = {
        primary: { bg: "bg-primary-50", bgHover: "bg-primary-600", text: "text-primary-700", textHover: "text-primary-600" },
        secondary: { bg: "bg-secondary-50", bgHover: "bg-secondary-600", text: "text-secondary-700", textHover: "text-secondary-600" },
    };
    return color === "secondary" ? colors.secondary : colors.primary;
};

export default function Treatments() {
    const treatments = [
        { title: "సొరియాసిస్", subtitle: "Psoriasis", desc: "చర్మంపై ఎర్రటి మచ్చలు మరియు పొలుసులను తగ్గించి, వ్యాధిని మూలాల నుండి నయం చేసే శాశ్వత పరిష్కారం.", image: "/images/treatments/psoriasis.png", icon: "/images/psoriasis.png", color: "primary" },
        { title: "మోకాళ్ళ నొప్పులు", subtitle: "Knee Pain", desc: "ఆపరేషన్ లేకుండా ఆయుర్వేద మరియు సిద్ధ వైద్యం ద్వారా కీళ్ళ నొప్పుల నుండి విముక్తి.", image: "/images/treatments/knee-pain.jpg", icon: "/images/arthritis.png", color: "secondary" },
        { title: "ఆస్తమా", subtitle: "Asthma", desc: "శ్వాసనాళాల సున్నితత్వాన్ని తగ్గించి, సహజ సిద్ధంగా శ్వాస తీసుకోవడాన్ని సులభతరం చేస్తుంది.", image: "/images/treatments/asthma.png", icon: "/images/astma.png", color: "primary" },
        { title: "సైనసైటిస్", subtitle: "Sinusitis", desc: "ముక్కులో శ్లేష్మం పేరుకుపోవడం మరియు తలనొప్పి వంటి సమస్యలకు మూలికా పరిష్కారం.", image: "/images/treatments/sinus.jpg", icon: "/images/sinusitis.png", color: "secondary" },
        { title: "మధుమేహం", subtitle: "Diabetes", desc: "రక్తంలో గ్లూకోజ్ స్థాయిలను అదుపులో ఉంచి, ఇతర అనారోగ్య సమస్యల నుండి రక్షణ కల్పిస్తుంది.", image: "/images/treatments/diabetic.jpg", icon: "/images/diabetes.png", color: "primary" },
        { title: "పిసిఓడి / సంతానలేమి", subtitle: "PCOD / Infertility", desc: "స్త్రీలలో హార్మోన్ల సమతుల్యతను కాపాడి, సహజంగా గర్భం దాల్చే అవకాశాలను పెంచుతుంది.", image: "/images/treatments/PCOD.png", icon: "/images/pcod1.png", color: "secondary" },
        { title: "జుట్టు సంరక్షణ", subtitle: "Hair Care", desc: "జుట్టు రాలడం తగ్గించి, సహజంగా పెరిగేలా చేసే మూలికా చికిత్సలు.", image: "/images/treatments/hairfall.jpg", icon: "/images/pcod1.png", color: "primary" },
        { title: "జీర్ణక్రియ సమస్యలు", subtitle: "Digestive Issues", desc: "అజీర్ణం, గ్యాస్ మరియు ఇతర జీర్ణకోశ సమస్యలకు మూలాల నుండి చికిత్స.", image: "/images/treatments/digestive.png", icon: "/images/solution.png", color: "secondary" },
    ];

    const sliderRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScroll = () => {
        if (sliderRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
            setCanScrollLeft(scrollLeft > 0);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
        }
    };

    useEffect(() => {
        checkScroll();
        window.addEventListener('resize', checkScroll);
        return () => window.removeEventListener('resize', checkScroll);
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (sliderRef.current) {
            const width = sliderRef.current.clientWidth;
            const scrollAmount = direction === 'left' ? -width / 2 : width / 2;
            sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            setTimeout(checkScroll, 500);
        }
    };

    return (
        <section id="treatments" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-6 font-sans">మా ప్రధాన <span className="text-primary-700">చికిత్సలు</span></h2>
                        <div className="w-24 h-1.5 bg-primary-600 mb-6"></div>
                        <p className="text-lg text-gray-500 font-bold uppercase tracking-[0.2em] font-sans">(Our Major Treatments)</p>
                    </motion.div>

                    <div className="flex gap-4">
                        <button
                            onClick={() => scroll('left')}
                            disabled={!canScrollLeft}
                            className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all ${canScrollLeft ? 'border-primary-700 text-primary-700 hover:bg-primary-700 hover:text-white' : 'border-gray-200 text-gray-200 cursor-not-allowed'}`}
                        >
                            <ChevronLeft size={28} />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            disabled={!canScrollRight}
                            className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all ${canScrollRight ? 'border-primary-700 text-primary-700 hover:bg-primary-700 hover:text-white' : 'border-gray-200 text-gray-200 cursor-not-allowed'}`}
                        >
                            <ChevronRight size={28} />
                        </button>
                    </div>
                </div>

                <div
                    ref={sliderRef}
                    onScroll={checkScroll}
                    className="flex gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-10"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {treatments.map((item, index) => {
                        const colorClasses = getColorClasses(item.color);
                        return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="min-w-[320px] md:min-w-[420px] snap-start"
                        >
                            <div className="bg-white rounded-[3rem] shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 group hover:-translate-y-4 flex flex-col h-[600px] overflow-hidden">
                                {/* Image Section */}
                                <div className="h-1/2 relative overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                                        <div className="text-white">
                                            <p className="text-xs font-black uppercase tracking-widest mb-1">Effective Treatment</p>
                                            <h4 className="text-xl font-bold">100% Herbal Solution</h4>
                                        </div>
                                    </div>
                                    {/* Icon Overlay */}
                                    <div className={`absolute top-6 right-6 w-16 h-16 ${colorClasses.bg} rounded-2xl flex items-center justify-center p-3 shadow-2xl backdrop-blur-sm border border-white/20`}>
                                        <img src={item.icon} alt="icon" className="w-full h-full object-contain" />
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="p-10 flex flex-col flex-grow">
                                    <h3 className="text-3xl font-black text-primary-950 mb-2 font-sans">{item.title}</h3>
                                    <p className={`text-[12px] ${colorClasses.text} font-black uppercase tracking-[0.2em] mb-6`}>{item.subtitle}</p>
                                    <p className="text-gray-500 text-lg leading-relaxed mb-8 line-clamp-3 italic font-sans">"{item.desc}"</p>

                                    <div className="mt-auto">
                                        <Link href={`/treatments/${item.subtitle.toLowerCase().replace(/\s+/g, '-')}`} className={`inline-flex items-center gap-3 ${colorClasses.textHover} font-black text-sm uppercase tracking-widest hover:gap-5 transition-all font-sans group/link`}>
                                            మరింత సమాచారం <ArrowRight size={20} className="group-hover/link:translate-x-2 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                        );
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <Link href="/treatments" className="inline-block bg-primary-700 text-white px-14 py-6 rounded-full font-black text-xl shadow-2xl shadow-primary-900/20 hover:bg-primary-800 hover:scale-105 active:scale-95 transition-all font-sans">
                        అన్ని చికిత్సలను చూడండి
                    </Link>
                </motion.div>
            </div>

            <style jsx>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </section>
    );
}
