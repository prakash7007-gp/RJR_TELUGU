"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

export default function Therapies() {
    const therapies = [
        {
            title: "స్నేహవస్తి",
            en: "Snehavasti",
            desc: "ముఖ్యంగా వాత దోషాలను సమతుల్యం చేయడానికి ఔషధ తైలాలు లేదా నెయ్యితో చేసే ఎనిమా చికిత్స.",
            icon: "/images/snehavasti.webp"
        },
        {
            title: "కషాయ వస్తి",
            en: "Kashaya Vasti",
            desc: "శరీరంలోని మలినాలను తొలగించి, వాత రోగాలను తగ్గించడానికి మూలికా కషాయాలతో చేసే ఎనిమా.",
            icon: "/images/kasyavasti.jpg"
        },
        {
            title: "శిరోధార",
            en: "Shirodhara",
            desc: "మానసిక ఒత్తిడిని తగ్గించి, ప్రశాంతతను చేకూర్చడానికి నుదుటిపై ఔషధ తైలాన్ని ధారగా పోసే చికిత్స.",
            icon: "/images/siordhara.avif"
        },
        {
            title: "అభ్యంగం",
            en: "Abhyangam",
            desc: "శరీర అలసటను తగ్గించి, రక్త ప్రసరణను మెరుగుపరిచే సంప్రదాయ ఆయుర్వేద తైల మర్దన.",
            icon: "/images/therapy.jpeg"
        },
        {
            title: "మూలికా ఆవిరి స్నానం",
            en: "Herbal Steam Bath",
            desc: "శరీరంలోని మలినాలను చెమట ద్వారా బయటకు పంపించి, చర్మాన్ని కాంతివంతంగా మార్చే ఆవిరి స్నానం.",
            icon: "/images/streambath.JPG"
        },
        {
            title: "పిజిచిల్",
            en: "Pizhichil",
            desc: "కీళ్ల నొప్పులు మరియు నరాల బలహీనతకు ఔషధ తైలంతో చేసే విశేషమైన కేరళ ఆయుర్వేద చికిత్స.",
            icon: "/images/pizhichil.webp"
        },
        {
            title: "నవర కిళి",
            en: "Navara Kizhi",
            desc: "కండరాల బలం కోసం ప్రత్యేక ఔషధ బియ్యం మరియు పాలతో చేసే పోషకమైన మసాజ్ చికిత్స.",
            icon: "/images/therpy-2.jpg"
        },
        {
            title: "కోలన్ హైడ్రోథెరపీ",
            en: "Colon Hydrotherapy",
            desc: "జీర్ణవ్యవస్థను శుభ్రపరచి, మలబద్ధకం మరియు గ్యాస్ సమస్యలను నివారించే అధునాతన చికిత్స.",
            icon: "/images/colon1.jpg"
        }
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
        <section className="py-24 bg-gray-50 overflow-hidden" id="therapies">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-2xl"
                    >
                        <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-6 font-sans">ప్రత్యేక <span className="text-primary-700">థెరపీలు</span></h2>
                        <div className="w-24 h-1.5 bg-primary-600 mb-6"></div>
                        <p className="text-lg text-gray-500 font-bold uppercase tracking-[0.2em] font-sans">(Exclusive Advanced Therapies)</p>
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
                    {therapies.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="min-w-[300px] md:min-w-[420px] snap-start"
                        >
                            <div className="bg-white rounded-[3.5rem] overflow-hidden group hover:-translate-y-4 h-[550px] flex flex-col border border-gray-100 transition-all duration-500 shadow-sm hover:shadow-2xl">
                                <div className="h-2/3 w-full overflow-hidden relative">
                                    <img
                                        src={item.icon}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                                    <div className="absolute bottom-8 left-8 right-8 text-white">
                                        <h3 className="text-3xl font-black mb-2 font-sans">{item.title}</h3>
                                        <p className="text-xs text-primary-400 font-black uppercase tracking-[0.2em]">{item.en}</p>
                                    </div>
                                </div>
                                <div className="p-10 flex flex-col flex-grow bg-white">
                                    <p className="text-gray-500 leading-relaxed italic mb-8 flex-grow line-clamp-2 font-sans">"{item.desc}"</p>

                                    <Link href="/appointment" className="inline-flex items-center gap-2 text-primary-700 font-black text-xs uppercase tracking-widest hover:gap-4 transition-all font-sans group/link">
                                        అపాయింట్‌మెంట్ బుక్ చేయండి <ArrowRight size={18} className="group-hover/link:translate-x-2 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </section>
    );
}
