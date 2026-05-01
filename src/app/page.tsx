"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import LegacySection from "@/components/LegacySection";
import Treatments from "@/components/Treatments";
import Therapies from "@/components/Therapies";
import AaryuvedamPillars from "@/components/AaryuvedamPillars";
import AyurWheels from "@/components/AyurWheels";
import Footer from "@/components/Footer";
import { Youtube, Play, ArrowRight, Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
    return (
        <main className="min-h-screen bg-white text-black font-sans selection:bg-primary-100 selection:text-primary-900">
            <Navbar />
            <Hero />

            {/* Quick Trust Section */}
            <Stats />

            {/* Legacy Section */}
            <LegacySection />

            {/* Major Treatments & Therapies */}
            <Treatments />
            <Therapies />

            {/* Core Values, Insurance and Medical Tourism */}
            <AaryuvedamPillars />
            
            {/* Home Care Section */}
            <AyurWheels />

            {/* Doctors Section - Gallery Style */}
            <section className="py-32 bg-gray-50">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-24"
                    >
                        <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-8 font-sans">మా వైద్య బృందం</h2>
                        <div className="w-24 h-1.5 bg-primary-600 mx-auto mb-8"></div>
                        <p className="text-xl text-gray-500 font-bold uppercase tracking-[0.3em]">(Our Medical Experts)</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
                        {[
                            { name: "డా. ఎన్. నవీన్", deg: "BSMS, M.Sc (Varma)", pos: "సీనియర్ కన్సల్టెంట్", img: "/images/naveersir1.png" },
                            { name: "డా. జె. కవిత", deg: "BSMS", pos: "కన్సల్టెంట్ ఫిజిషియన్", img: "/images/kavitha.png" },
                            { name: "డా. ఆర్. దక్షిణ మూర్తి", deg: "BNYS", pos: "నేచురోపతి నిపుణులు", img: "/images/dhakshnamoorthy.png" }
                        ].map((doc, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group"
                            >
                                <div className="relative h-[600px] w-full rounded-[3.5rem] overflow-hidden shadow-2xl bg-white border border-gray-100">
                                    <img
                                        src={doc.img}
                                        alt={doc.name}
                                        className="w-full h-full object-cover object-top transition-all duration-700"
                                    />
                                    <div className="absolute inset-x-8 bottom-8">
                                        <div className="bg-white/90 backdrop-blur-md p-10 rounded-[2.5rem] shadow-2xl transform group-hover:-translate-y-4 transition-transform duration-500 border border-white/50">
                                            <h3 className="text-3xl font-black text-primary-950 mb-2">{doc.name}</h3>
                                            <p className="text-primary-600 font-black mb-4 uppercase tracking-[0.2em] text-[10px] italic">{doc.deg}</p>
                                            <div className="h-0.5 w-full bg-primary-100 mb-6"></div>
                                            <p className="text-gray-600 font-bold text-sm tracking-widest">{doc.pos}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Real Stories Section - Premium Testimonials */}
            <section className="py-32 bg-primary-950 text-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary-900/20 to-transparent"></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center mb-24">
                        <Quote className="w-20 h-20 text-primary-800 mx-auto mb-10 opacity-30" />
                        <h2 className="text-4xl md:text-7xl font-black mb-8 leading-tight font-sans">నిజమైన <span className="text-primary-500 italic font-sans">విజయ గాథలు</span></h2>
                        <p className="text-xl text-primary-300 font-bold uppercase tracking-[0.4em] mb-12">(Patient Success Stories)</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {[
                            {
                                tag: "మోకాళ్ళ నొప్పులు (Knee Pain)",
                                story: "రెండేళ్లపాటు మోకాళ్ళ నొప్పులతో ఇబ్బంది పడ్డాను. RJR ఆసుపత్రికి వచ్చిన ఐదు రోజుల్లోనే చాలా మార్పు కనిపించింది. ఇప్పుడు ఎవరి సహాయం లేకుండా నడవగలుగుతున్నాను.",
                                patient: "శ్రీమతి ప్రియా దేవి",
                                location: "హైదరాబాద్"
                            },
                            {
                                tag: "సొరియాసిస్ (Psoriasis)",
                                story: "చాలా కాలంగా ఉన్న చర్మ సమస్యలు RJR ఆసుపత్రిలోని చికిత్సతో కేవలం 45 రోజుల్లోనే పూర్తిగా నయమయ్యాయి. ఇప్పుడు నేను ఎంతో ఆత్మవిశ్వాసంతో ఉన్నాను.",
                                patient: "రాజేష్ కుమార్",
                                location: "విశాఖపట్నం"
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/5 backdrop-blur-3xl p-16 rounded-[4rem] border border-white/10 relative group hover:border-primary-500/50 transition-all font-sans"
                            >
                                <div className="flex gap-1 mb-8">
                                    {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="#ef4444" color="#ef4444" />)}
                                </div>
                                <p className="text-2xl md:text-3xl text-primary-50 leading-relaxed mb-12 font-medium italic font-sans">
                                    "{item.story}"
                                </p>
                                <div className="flex items-center gap-6">
                                    <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-primary-800 rounded-[1.5rem] flex items-center justify-center font-black text-3xl shadow-xl">
                                        {item.patient[0]}
                                    </div>
                                    <div>
                                        <div className="font-black text-2xl mb-1 font-sans">{item.patient}</div>
                                        <div className="text-primary-400 text-[10px] font-black uppercase tracking-widest">{item.location} | వెరిఫైడ్ పేషెంట్</div>
                                    </div>
                                </div>
                                <div className="absolute top-12 right-12 text-[10px] bg-primary-600 px-6 py-2 rounded-full font-black uppercase tracking-widest">
                                    {item.tag}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-20">
                        <Link href="/contact" className="bg-white text-primary-950 px-16 py-6 rounded-full font-black text-xl hover:bg-primary-50 transition-all shadow-2xl hover:-translate-y-2 inline-block font-sans">
                            మీ ఆరోగ్య ప్రయాణాన్ని ప్రారంభించండి
                        </Link>
                    </div>
                </div>
            </section>

            {/* Health Hub (Blog/FAQ Preview) */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                        <div>
                            <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-8 font-sans">ఆరోగ్య సమాచారం</h2>
                            <p className="text-xl text-gray-500 font-bold uppercase tracking-[0.3em]">(Health Insights & FAQs)</p>
                        </div>
                        <Link href="/blog" className="group inline-flex items-center gap-4 text-primary-700 font-black text-lg uppercase tracking-widest font-sans">
                            మరింత సమాచారం <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Blog Post Card */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                { title: "ఆయుర్వేదంతో జీవనశైలి మార్పులు", desc: "నేటి కాలంలో ఆహారం మరియు అలవాట్ల పై అవగాహన...", img: "/images/aboutbg.jpg" },
                                { title: "సహజ సిద్ధంగా రోగనిరోధక శక్తి", desc: "రోగనిరోధక శక్తిని పెంచుకోవడానికి చిట్కాలు...", img: "/images/leaf1.jpg" }
                            ].map((post, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -10 }}
                                    className="bg-gray-50 rounded-[3rem] overflow-hidden border border-gray-100 group shadow-sm hover:shadow-xl transition-all font-sans"
                                >
                                    <div className="h-56 bg-primary-100 overflow-hidden relative">
                                        <img src={post.img} alt="Blog" className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute top-6 left-6 bg-primary-600 text-white px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">Health Tips</div>
                                    </div>
                                    <div className="p-10">
                                        <h4 className="text-2xl font-black text-primary-950 mb-4 leading-tight font-sans">{post.title}</h4>
                                        <p className="text-gray-500 text-sm mb-8 font-sans">{post.desc}</p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">మే 01, 2024</span>
                                            <span className="text-primary-600 font-black text-xs uppercase tracking-widest font-sans">చదవండి</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* FAQ Style List */}
                        <div className="flex flex-col gap-6 justify-center font-sans">
                            {[
                                { q: "చికిత్స ఎంత కాలం పడుతుంది?", a: "సమస్య తీవ్రతను బట్టి సాధారణంగా 3 నుండి 6 నెలల చికిత్స అవసరం ఉంటుంది." },
                                { q: "పత్యం ఉండాలా?", a: "అవును, ఆయుర్వేద వైద్యంలో మందులతో పాటు ఆహార నియమాలు చాలా ముఖ్యం." },
                                { q: "మందులకు సైడ్ ఎఫెక్ట్స్ ఉంటాయా?", a: "మా వద్ద అందించే మందులు 100% మూలికా సిద్ధమైనవి, ఎటువంటి పక్క ప్రభావాలు ఉండవు." }
                            ].map((faq, i) => (
                                <div key={i} className="p-8 rounded-3xl bg-primary-50/50 border border-primary-100/30 hover:bg-primary-50 transition-colors cursor-pointer group">
                                    <h4 className="text-xl font-black text-primary-950 mb-3 flex items-center justify-between font-sans text-left">
                                        {faq.q}
                                        <ArrowRight size={18} className="text-primary-300 group-hover:translate-x-1 group-hover:text-primary-700 transition-all" />
                                    </h4>
                                    <p className="text-gray-500 font-medium font-sans text-left">{faq.a}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Video Hub */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center mb-24">
                        <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-8 font-sans">వీడియో గ్యాలరీ</h2>
                        <p className="text-xl text-gray-500 font-bold uppercase tracking-[0.3em]">(Watch & Learn)</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                        {[
                            "/images/nadi1.png",
                            "/images/md sir nadi.png",
                            "/images/BANNER.jpg",
                            "/images/rjr-banner.jpg"
                        ].map((img, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.02 }}
                                className="group cursor-pointer relative"
                            >
                                <div className="aspect-video bg-gray-100 rounded-[2.5rem] overflow-hidden relative shadow-2xl">
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-primary-950/40 transition-all z-10">
                                        <div className="w-20 h-20 bg-primary-700 text-white rounded-full flex items-center justify-center shadow-3xl group-hover:scale-110 transition-transform">
                                            <Play fill="white" size={28} />
                                        </div>
                                    </div>
                                    <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="Video" />
                                </div>
                                <div className="mt-6 flex items-center justify-between px-2">
                                    <div className="flex items-center gap-3">
                                        <Youtube className="text-primary-600" size={20} />
                                        <span className="font-black text-sm text-primary-950 font-sans">RJR Herbal Official</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans">10M+ Views</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
