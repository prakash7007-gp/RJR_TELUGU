"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Sparkles, LayoutGrid, HeartPulse, Plane } from "lucide-react";
import Link from "next/link";

export default function AaryuvedamPillars() {
    const pillars = [
        {
            title: "సురక్షితమైన వాతావరణం",
            en: "Safe Environment",
            desc: "మీ ఆరోగ్యం మా మొదటి ప్రాధాన్యత, సంప్రదాయం మరియు సౌకర్యంతో కూడిన సంరక్షణ.",
            icon: <ShieldCheck className="w-12 h-12 text-primary-600" />
        },
        {
            title: "పరిశుభ్రమైన ప్రక్రియ",
            en: "Hygienic Process",
            desc: "మా పరిశుభ్రమైన విధానాలు మీ భద్రత మరియు సౌకర్యాన్ని నిర్ధారిస్తాయి.",
            icon: <Sparkles className="w-12 h-12 text-primary-600" />
        },
        {
            title: "విస్తృత శ్రేణి చికిత్సలు",
            en: "Wide Assortment",
            desc: "మీ ప్రత్యేక ఆరోగ్య అవసరాలకు అనుగుణంగా రూపొందించబడిన చికిత్సలు.",
            icon: <LayoutGrid className="w-12 h-12 text-primary-600" />
        }
    ];

    return (
        <section className="py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-6 font-sans">
                        ఎందుకు <span className="text-primary-700">RJR హాస్పిటల్స్?</span>
                    </h2>
                    <p className="text-xl text-gray-500 font-bold uppercase tracking-[0.3em]">(Our Core Values)</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
                    {pillars.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-primary-50/50 p-12 rounded-[3.5rem] border border-primary-100 flex flex-col items-center text-center group hover:bg-white hover:shadow-2xl hover:shadow-secondary/100/10 transition-all duration-500"
                        >
                            <div className="mb-8 group-hover:scale-110 transition-transform duration-500">
                                {item.icon}
                            </div>
                            <h3 className="text-3xl font-black text-primary-950 mb-4">{item.title}</h3>
                            <p className="text-xs font-black text-primary-600 mb-6 uppercase tracking-[0.3em]">{item.en}</p>
                            <p className="text-gray-500 text-lg leading-relaxed font-medium">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Medical Tourism & Insurance Banners */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative group overflow-hidden rounded-[4rem] bg-gradient-to-br from-primary-900 to-primary-950 p-16 text-white h-[450px] flex flex-col justify-center"
                    >
                        <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
                            <HeartPulse size={200} />
                        </div>
                        <h3 className="text-4xl md:text-5xl font-black mb-6 leading-tight">హెల్త్ ఇన్సూరెన్స్ <br /> కింద ఆయుర్వేదం</h3>
                        <p className="text-xl text-primary-200 mb-10 max-w-md font-medium">మీ పాలసీతో నగదు రహిత చికిత్స (Cashless Treatment) పొందండి.</p>
                        <Link href="/contact" className="bg-white text-primary-950 px-10 py-4 rounded-full font-black text-lg w-fit hover:bg-primary-50 transition-all shadow-xl">
                            మరింత చదవండి
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative group overflow-hidden rounded-[4rem] bg-gradient-to-br from-primary-900 to-primary-950 p-16 text-white h-[450px] flex flex-col justify-center"
                    >
                        <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
                            <Plane size={200} />
                        </div>
                        <h3 className="text-4xl md:text-5xl font-black mb-6 leading-tight">మెడికల్ టూరిజం <br /> ఇండియాలో</h3>
                        <p className="text-xl text-primary-200 mb-10 max-w-md font-medium">అంతర్జాతీయ ప్రమాణాలతో కూడిన ఆయుర్వేద మరియు సిద్ధ వైద్య సేవలు.</p>
                        <Link href="/contact" className="bg-white text-primary-950 px-10 py-4 rounded-full font-black text-lg w-fit hover:bg-primary-50 transition-all shadow-xl">
                            మరింత సమాచారం
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
