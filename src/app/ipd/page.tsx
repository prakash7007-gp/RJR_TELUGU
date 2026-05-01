"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Bed, Utensils, Activity, ShieldCheck, HeartPulse, Clock, Sparkles, ChevronRight, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const facilities = [
    { icon: <Bed size={32} />, title: "వసతి సదుపాయం", sub: "Premium Accommodation", desc: "ప్రశాంతమైన వాతావరణంలో సంప్రదాయ మరియు ఆధునిక సౌకర్యాలతో కూడిన విశాలమైన గదులు." },
    { icon: <Utensils size={32} />, title: "ఆహార పద్ధతులు", sub: "Dietary Care", desc: "వైద్యుల పర్యవేక్షణలో రోగి ఆరోగ్యానికి అనుగుణంగా తయారు చేయబడిన సాత్విక మరియు మూలికా ఆహారం." },
    { icon: <Activity size={32} />, title: "నిరంతర పర్యవేక్షణ", sub: "24/7 Medical Care", desc: "అర్హత కలిగిన నర్సింగ్ సిబ్బంది మరియు వైద్యుల నిరంతర పర్యవేక్షణ మరియు సంరక్షణ." },
    { icon: <Sparkles size={32} />, title: "థెరపీ సేవలు", sub: "On-site Therapies", desc: "ఆసుపత్రి లోపలే అత్యాధునిక ఆయుర్వేద మరియు సిద్ధ వైద్య థెరపీ సెంటర్లు." },
];

export default function IPDPage() {
    return (
        <main className="min-h-screen bg-white text-black font-sans">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-primary-950 text-white py-32 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(204,34,32,0.4),transparent_50%)]"></div>
                </div>
                
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="max-w-4xl"
                    >
                        <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight italic">IPD <span className="text-secondary not-italic">సేవలు</span></h1>
                        <p className="text-xl md:text-2xl text-primary-200 font-medium uppercase tracking-[0.3em] mb-12">(In-Patient Department)</p>
                        <p className="text-xl text-primary-100/80 max-w-2xl leading-relaxed italic border-l-4 border-primary-600 pl-8 font-sans">
                            RJR హెర్బల్ హాస్పిటల్స్‌లో సంపూర్ణ నివాస వైద్య సేవలను అనుభవించండి. మా IPD సేవలు తీవ్రమైన వ్యాధులకు ప్రత్యేక శ్రద్ధ మరియు నిరంతర పర్యవేక్షణ కోసం రూపొందించబడ్డాయి.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Core Values / Features */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="lg:w-1/2">
                            <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-8 leading-tight font-sans">పూర్తి స్థాయి <br /><span className="text-primary-600">వైద్య సదుపాయాలు</span></h2>
                            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-sans">వైద్య చికిత్సతో పాటు, జీవనశైలి మార్పులు మరియు సరైన పోషకాహారం ద్వారా వేగంగా కోలుకోవడానికి మేము సహకరిస్తాము.</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {[
                                    { icon: <ShieldCheck className="text-secondary-600" />, label: "సురక్షితమైన వాతావరణం", info: "Safe & Sanitized Rooms" },
                                    { icon: <HeartPulse className="text-primary-600" />, label: "ప్రత్యేక వైద్య సహాయం", info: "Specialized Nursing" },
                                    { icon: <Clock className="text-secondary-600" />, label: "అత్యవసర చికిత్స", info: "Emergency Response" },
                                    { icon: <Sparkles className="text-primary-600" />, label: "సహజ సిద్ధమైన వైద్యం", info: "100% Herbal Focus" },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 p-6 bg-gray-50 rounded-3xl border border-gray-100 hover:bg-primary-50 transition-colors group">
                                        <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div className="font-black text-primary-950 whitespace-nowrap font-sans">{item.label}</div>
                                            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.info}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:w-1/2 aspect-square relative">
                            <div className="absolute inset-0 bg-primary-100 rounded-[5rem] rotate-6"></div>
                            <img 
                                src="/images/hero2.jpg" 
                                alt="Hospital Room" 
                                className="absolute inset-0 w-full h-full object-cover rounded-[5rem] shadow-2xl relative z-10 -rotate-3 hover:rotate-0 transition-transform duration-700"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Facilities Grid */}
            <section className="py-24 bg-primary-50/50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl md:text-5xl font-black text-primary-950 mb-6 font-sans">మా సౌకర్యాలు (Our Facilities)</h2>
                        <div className="w-24 h-1.5 bg-primary-600 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {facilities.map((f, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-white p-12 rounded-[4rem] shadow-sm hover:shadow-2xl transition-all border border-gray-100 group"
                            >
                                <div className="w-20 h-20 bg-primary-50 text-primary-600 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500 group-hover:rotate-6">
                                    {f.icon}
                                </div>
                                <h3 className="text-2xl font-black text-primary-950 mb-2 font-sans">{f.title}</h3>
                                <div className="text-[10px] font-black uppercase text-primary-600 tracking-widest mb-6">{f.sub}</div>
                                <p className="text-gray-500 leading-relaxed italic font-sans">"{f.desc}"</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="bg-primary-950 rounded-[5rem] p-12 lg:p-24 relative overflow-hidden text-center">
                        <div className="max-w-4xl mx-auto relative z-10">
                            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 italic font-sans">ఏలా <span className="text-secondary not-italic">చేరాలి?</span></h2>
                            <p className="text-xl text-primary-200 mb-16 uppercase tracking-[0.3em] font-sans">(Admission Process)</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                                {[
                                    { step: "01", title: "సంప్రదింపు", info: "ముందుగా మా వైద్యులను సంప్రదించి IPD అవసరాన్ని నిర్ధారించుకోండి." },
                                    { step: "02", title: "నమోదు", info: "అడ్మిషన్ ఫార్మాలిటీలు మరియు డాక్యుమెంటేషన్ పూర్తి చేయండి." },
                                    { step: "03", title: "చికిత్స", info: "మీ వ్యక్తిగత చికిత్స ప్రణాళికతో ఆరోగ్య ప్రయాణాన్ని ప్రారంభించండి." }
                                ].map((s, i) => (
                                    <div key={i} className="relative group">
                                        <div className="text-6xl font-black text-primary-800 group-hover:text-secondary-500 transition-colors mb-6">{s.step}</div>
                                        <h3 className="text-2xl font-black text-white mb-4 font-sans">{s.title}</h3>
                                        <p className="text-primary-200/70 border-l-2 border-primary-800 pl-6 font-sans">{s.info}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Global CTA */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-4xl mx-auto bg-gray-50 p-16 rounded-[4rem] border border-gray-100 shadow-xl">
                        <h2 className="text-3xl md:text-5xl font-black text-primary-950 mb-8 leading-tight italic font-sans">ప్రకృతి ఒడిలో <br /><span className="text-primary-600 not-italic">విశ్రాంతి తీసుకోండి</span></h2>
                        <p className="text-xl text-gray-500 mb-12 font-medium font-sans">ఆయుర్వేద శక్తిని అనుభవించడానికి సిద్ధంగా ఉన్నారా? ఈరోజే సంప్రదించండి.</p>
                        <div className="flex flex-col md:flex-row gap-6 justify-center">
                            <Link href="/appointment" className="bg-primary-600 text-white px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-primary-500 transition-all shadow-2xl flex items-center justify-center gap-3 font-sans">
                                <PhoneCall size={18} /> అపాయింట్‌మెంట్ బుక్ చేసుకోండి
                            </Link>
                            <Link href="/contact" className="bg-white text-primary-950 border-2 border-primary-950 px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-primary-950 hover:text-white transition-all flex items-center justify-center gap-3 group font-sans">
                                ఉచిత సంప్రదింపులు <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
