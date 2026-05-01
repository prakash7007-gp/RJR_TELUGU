"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, FlaskConical as Flask, Microchip as Microscope, Award, CheckCircle2, ChevronRight, PhoneCall, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const tests = [
    { icon: <Flask size={32} />, title: "మూలికా స్వచ్ఛత", sub: "Herbal Purity", desc: "Rigorous testing of raw materials to ensure 100% organic and pesticide-free herbs." },
    { icon: <Microscope size={32} />, title: "శాస్త్రీయ పరిశోధన", sub: "Scientific Research", desc: "Advanced lab analysis for active ingredient concentration and efficacy." },
    { icon: <ShieldCheck size={32} />, title: "నాణ్యత ప్రమాణాలు", sub: "Quality Standards", desc: "ISO and GMP-certified manufacturing processes for maximum safety and hygiene." },
    { icon: <Award size={32} />, title: "ప్రమాణీకరణ", sub: "Certification", desc: "Each batch of medicine is tested and certified before being dispatched to our clinics." },
];

export default function QualityLabPage() {
    return (
        <main className="min-h-screen bg-white text-black font-sans">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-primary-950 text-white py-32 relative overflow-hidden">
                <div className="absolute inset-0 opacity-15">
                    <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary-800/40 to-transparent"></div>
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M10 0v10H0V0h10zm10 10v10H10V10h10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>
                
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-8xl font-black mb-8 italic">క్వాలిటీ <span className="text-primary-500 not-italic">చెక్</span></h1>
                        <p className="text-xl text-primary-200 font-medium uppercase tracking-[0.3em] mb-12">(Quality Testing Lab)</p>
                        <p className="text-xl text-primary-100/80 max-w-2xl mx-auto leading-relaxed border-t-2 border-primary-800 pt-8 mt-8 italic">
                            At RJR Herbal Hospitals, quality is not a choice, it is our legacy. Our advanced quality testing laboratory ensures that every drop of medicine is pure, safe, and effective.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="lg:w-1/2 relative group">
                            <div className="absolute inset-0 bg-primary-600 rounded-[5rem] rotate-3 opacity-10 group-hover:rotate-0 transition-transform duration-700"></div>
                            <img 
                                src="/images/solution.png" 
                                alt="Laboratory Testing" 
                                className="w-full aspect-square object-cover rounded-[5rem] shadow-2xl relative z-10 transition-transform duration-700 hover:scale-105"
                            />
                            <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-[3rem] shadow-2xl z-20 border border-gray-100 max-w-xs transition-transform duration-500 hover:-translate-y-4">
                                <div className="text-4xl font-black text-primary-600 mb-2">100%</div>
                                <div className="text-lg font-black text-primary-950 mb-1">Pure & Secure</div>
                                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest italic">Herbally TestedBatch</div>
                            </div>
                        </div>
                        <div className="lg:w-1/2">
                            <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-8 leading-tight">మా ప్రాధాన్యత <br /><span className="text-primary-600">మీ ఆరోగ్యం</span></h2>
                            <p className="text-xl text-gray-700 mb-10 leading-relaxed font-medium">We blend ancient wisdom with modern science to validate the potency of our herbal formulations. Our labs are equipped with high-end instrumentation for thorough clinical analysis.</p>
                            
                            <div className="space-y-6">
                                {[
                                    "No Heavy Metals (Lead, Mercury, Arsenic)",
                                    "Extensive Batch Testing Records",
                                    "Natural Potency Standardization",
                                    "ISO & GMP Compliant Processes"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 text-primary-950 font-black text-lg">
                                        <div className="w-8 h-8 bg-primary-50 rounded-full flex items-center justify-center text-primary-600">
                                            <CheckCircle2 size={18} />
                                        </div>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-24">
                        <h2 className="text-4xl md:text-5xl font-black text-primary-950 mb-6 italic">శాస్త్రీయ <span className="not-italic text-primary-600">ప్రమాణాలు</span></h2>
                        <div className="w-24 h-1.5 bg-primary-600 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {tests.map((t, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -15 }}
                                className="bg-white p-12 rounded-[4rem] shadow-sm hover:shadow-2xl transition-all border border-gray-100 group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-primary-50 rounded-bl-[6rem] -z-0"></div>
                                <div className="w-20 h-20 bg-primary-50 text-primary-600 rounded-[2rem] flex items-center justify-center mb-10 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 shadow-inner p-4 relative z-10">
                                    {t.icon}
                                </div>
                                <h3 className="text-2xl font-black text-primary-950 mb-2 relative z-10">{t.title}</h3>
                                <div className="text-[10px] font-black uppercase text-primary-600 tracking-widest mb-6 relative z-10">{t.sub}</div>
                                <p className="text-gray-500 leading-relaxed italic relative z-10">"{t.desc}"</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certification Badge */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-5xl mx-auto bg-primary-950 rounded-[5rem] p-16 lg:p-32 text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl -ml-16 -mb-16"></div>
                        
                        <div className="relative z-10">
                            <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-12 border-2 border-primary-500 animate-pulse">
                                <Sparkles size={48} className="text-primary-500" />
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black mb-10 italic leading-tight">150 ఏళ్లుగా మారిన <br /><span className="text-primary-500 not-italic uppercase tracking-widest">మచ్చలేని నమ్మకం</span></h2>
                            <p className="text-2xl text-primary-200 mb-16 leading-relaxed max-w-3xl mx-auto font-medium italic">
                                "Our medicine is not just treatment; it is a promise of purity passed down through 5 generations."
                            </p>
                            <div className="flex flex-col md:flex-row gap-8 justify-center">
                                <div className="bg-white/5 backdrop-blur-md px-10 py-6 rounded-3xl border border-white/10">
                                    <div className="text-3xl font-black text-primary-500 mb-1">ISO 9001</div>
                                    <div className="text-[10px] uppercase font-black tracking-widest text-primary-200">Certified Quality</div>
                                </div>
                                <div className="bg-white/5 backdrop-blur-md px-10 py-6 rounded-3xl border border-white/10">
                                    <div className="text-3xl font-black text-primary-500 mb-1">GMP</div>
                                    <div className="text-[10px] uppercase font-black tracking-widest text-primary-200">Manufacturing Practices</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-24 bg-white text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-5xl font-black text-primary-950 mb-12 italic leading-tight">ఆరోగ్యానికి <span className="text-primary-600">మొదటి మెట్టు</span></h2>
                    <div className="flex flex-col md:flex-row gap-6 justify-center">
                        <Link href="/appointment" className="bg-primary-600 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary-500 transition-all shadow-2xl flex items-center justify-center gap-3">
                            <PhoneCall size={18} /> Book Appointment
                        </Link>
                        <Link href="/contact" className="bg-white text-primary-950 border-4 border-primary-950 px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary-950 hover:text-white transition-all flex items-center justify-center gap-3">
                             Free Consultation <ChevronRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
