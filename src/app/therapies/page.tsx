"use client";

import Therapies from "@/components/Therapies";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ChevronRight, CheckCircle2, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";

export default function TherapiesPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Header Section */}
            <section className="bg-primary-950 text-white py-32 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(204,34,32,0.3),transparent_50%)]"></div>
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>
                
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-4xl"
                    >
                        <div className="flex items-center gap-2 text-primary-300 font-bold uppercase tracking-widest text-xs mb-6">
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <ChevronRight size={14} />
                            <span className="text-white">Therapies</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight font-sans">
                            Traditional <span className="text-primary-500">Therapies</span>
                        </h1>
                        <p className="text-xl text-primary-200 leading-relaxed font-medium max-w-2xl">
                            Experience the ancient wisdom of Ayurveda and Siddha medicine with our specialized therapeutic treatments for complete wellness and rejuvenation.
                        </p>
                        <div className="flex flex-wrap gap-6 mt-10">
                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                                <CheckCircle2 className="text-primary-500" size={20} />
                                <span className="font-bold text-sm">Expert Therapists</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                                <CheckCircle2 className="text-primary-500" size={20} />
                                <span className="font-bold text-sm">Proven Results</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Therapies Component */}
            <div className="-mt-10">
                <Therapies />
            </div>

            {/* Benefits Section */}
            <section className="py-24 bg-primary-50/30">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-primary-950 mb-6">Benefits of Our Therapies</h2>
                        <div className="w-24 h-1.5 bg-primary-600 mx-auto mb-6"></div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: "💆", title: "Stress Relief", desc: "Mental relaxation and peace of mind" },
                            { icon: "🩸", title: "Better Circulation", desc: "Improved blood flow throughout body" },
                            { icon: "💪", title: "Muscle Strength", desc: "Stronger muscles and joints" },
                            { icon: "✨", title: "Skin Glow", desc: "Radiant and healthy skin" }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white p-8 rounded-[2.5rem] text-center shadow-sm hover:shadow-xl transition-all border border-gray-100"
                            >
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <h3 className="text-xl font-black text-primary-950 mb-2">{item.title}</h3>
                                <p className="text-gray-500 text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-950 text-white relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-800/30 rounded-full blur-3xl"></div>
                </div>
                
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl md:text-6xl font-black mb-6">Begin Your Healing Journey Today</h2>
                        <p className="text-xl text-primary-200 mb-10 max-w-2xl mx-auto">
                            Our expert therapists are ready to provide you with personalized Ayurvedic therapies for lasting health and wellness.
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 justify-center">
                            <Link href="/appointment" className="bg-primary-600 text-white px-10 py-5 rounded-full font-black text-lg uppercase tracking-widest hover:bg-primary-500 transition-all shadow-2xl hover:shadow-primary-700/30 hover:-translate-y-2 flex items-center justify-center gap-3">
                                <PhoneCall size={20} />
                                Book Appointment
                            </Link>
                            <Link href="/contact" className="bg-white text-primary-950 px-10 py-5 rounded-full font-black text-lg uppercase tracking-widest hover:bg-primary-50 transition-all shadow-2xl flex items-center justify-center gap-3">
                                <CheckCircle2 size={20} />
                                Free Consultation
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
