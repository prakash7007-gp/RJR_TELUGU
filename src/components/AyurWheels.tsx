"use client";

import { motion } from "framer-motion";
import { Home, Clock, Heart, ShieldCheck } from "lucide-react";

export default function AyurWheels() {
    return (
        <section className="py-24 bg-primary-950 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-800 rounded-full blur-[200px] opacity-10 -mr-64 -mt-64"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2"
                    >
                        <div className="inline-block px-4 py-1.5 bg-primary-600 text-white rounded-full text-xs font-black uppercase tracking-widest mb-6">
                            Home Care Service
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                            ఆయూర్ వీల్స్: <br />
                            <span className="text-primary-500">మీ ఇంటి వద్దే వైద్య సేవలు</span>
                        </h2>
                        <p className="text-xl text-primary-100/70 mb-10 leading-relaxed max-w-xl">
                            ఆసుపత్రికి రాలేని రోగుల కోసం, వారి ఇంటి వద్దే సురక్షితమైన మరియు నాణ్యమైన ఆయుర్వేద చికిత్సలను అందించే ప్రత్యేక సేవ.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { title: "ఇంటి వద్దే చికిత్స", desc: "మీ సౌకర్యార్థం ఇంటి వద్దే చికిత్సలు.", icon: <Home /> },
                                { title: "24/7 సంరక్షణ", desc: "అవసరమైనప్పుడు తక్షణ వైద్య సహాయం.", icon: <Clock /> },
                                { title: "నిపుణులైన వైద్యులు", desc: "అనుభవజ్ఞులైన వైద్య బృందం పర్యవేక్షణ.", icon: <Heart /> },
                                { title: "పూర్తి భద్రత", desc: "అంతర్జాతీయ ప్రమాణాలతో కూడిన భద్రత.", icon: <ShieldCheck /> }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-5">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 text-primary-500">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-xl mb-1">{item.title}</h4>
                                        <p className="text-sm text-primary-100/50">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative"
                    >
                        <div className="aspect-square bg-gradient-to-br from-primary-800 to-primary-950 rounded-[60px] p-8 relative overflow-hidden">
                            <img
                                src="/images/hero2.jpg"
                                alt="Ayur Wheels"
                                className="w-full h-full object-cover rounded-[40px] opacity-60 mix-blend-overlay"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{ y: [0, -20, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="bg-white p-10 rounded-[40px] shadow-2xl text-primary-950 text-center max-w-xs"
                                >
                                    <div className="text-5xl font-black mb-2">10k+</div>
                                    <div className="font-bold text-sm uppercase tracking-widest text-primary-700">సంతోషకరమైన రోగులు</div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
