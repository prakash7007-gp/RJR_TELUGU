"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

export default function LegacySection() {
    return (
        <section className="py-24 bg-gray-50 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-100/30 skew-x-12 translate-x-32"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6">
                            <Leaf size={14} />
                            <span>1874 నుండి</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-8 leading-tight font-sans">
                            150 ఏళ్లకు పైగా <br />  
                            <span className="text-primary-600">నమ్మకమైన వైద్యం</span>
                        </h2>
                        <h3 className="text-xl text-gray-700 font-bold mb-6 italic font-sans leading-relaxed">
                            "5 తరాలుగా.. మీ ఆరోగ్యం మా బాధ్యత"
                        </h3>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6 font-medium font-sans">
                            1874 నుండి సంప్రదాయ సిద్ధ మరియు ఆయుర్వేద వైద్యంలో RJR హెర్బల్ హాస్పిటల్స్ ఒక విశ్వసనీయమైన పేరుగా నిలిచింది. మా పూర్వీకుల నుండి వచ్చిన అపారమైన జ్ఞానం మరియు ఆధునిక వైద్య విధానాల కలయికతో, మేము లక్షలాది మందికి సంపూర్ణ ఆరోగ్యాన్ని అందిస్తున్నాము.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed mb-10 font-medium font-sans">
                            దీర్ఘకాలిక వ్యాధులైన ఆస్తమా, సోరియాసిస్, కీళ్ళ నొప్పులు మరియు ఇతర మొండి వ్యాధులకు మూలాల నుండి చికిత్స అందించడం మా ప్రత్యేకత.
                        </p>

                        <div className="flex flex-wrap gap-6">
                            <Link href="/about" className="bg-primary-700 text-white px-10 py-4 rounded-full font-black text-lg shadow-xl hover:bg-primary-800 hover:-translate-y-1 transition-all inline-flex items-center gap-2 font-sans">
                                మా ప్రయాణం చూడండి <ArrowRight size={20} />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Image / Visuals */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative rounded-[3.5rem] overflow-hidden border-4 border-white shadow-2xl h-[500px]">
                            <img
                                src="/images/hero2.jpg"
                                alt="Legacy"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 to-transparent"></div>
                            <div className="absolute bottom-10 left-10 text-white">
                                <p className="text-5xl font-black mb-2">100+</p>
                                <p className="text-primary-200 font-bold uppercase tracking-widest text-sm">Branches Across India</p>
                            </div>
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white rounded-full p-4 flex items-center justify-center hidden md:flex shadow-xl border border-primary-50">
                            <div className="w-full h-full rounded-full border-2 border-primary-100 flex items-center justify-center text-center">
                                <div className="text-[10px] font-black text-primary-900 uppercase tracking-widest leading-relaxed">
                                    Trusted by <br /> <span className="text-3xl text-primary-600">60L+</span> <br /> Happy Patients
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
