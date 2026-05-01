"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { History, Target, Eye, Award, Quote, Users, HeartPulse, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
    return (
        <main className="min-h-screen bg-white text-black font-sans">
            <Navbar />

            {/* About Hero */}
            <section className="bg-primary-950 text-white py-40 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/aboutbg.jpg')] bg-cover bg-center opacity-20"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-primary-950/90 to-primary-900/40"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <span className="inline-block bg-primary-600/30 backdrop-blur-sm text-primary-300 px-6 py-2 rounded-full font-black mb-8 text-sm uppercase tracking-[0.3em] border border-primary-500/30">
                            Est. 1857
                        </span>
                        <h1 className="text-5xl md:text-8xl font-black mb-8 italic leading-tight">
                            మా సాటిలేని <br /><span className="text-primary-500 not-italic">వారసత్వం</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-primary-100 max-w-4xl mx-auto leading-relaxed font-bold uppercase tracking-wider opacity-80">
                            (The Unmatchable Legacy of RJR)
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Legacy Content Section */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-24"
                        >
                            <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-10 leading-tight font-sans">
                                5 తరాలుగా... <br /><span className="text-primary-700">150+ సంవత్సరాల వైద్య సేవ</span>
                            </h2>
                            <p className="text-gray-600 text-xl leading-relaxed mb-8 font-medium italic">
                                "RJR యొక్క సాటిలేని వారసత్వం నేటికీ 5 తరాలుగా, 150+ సంవత్సరాలకు పైగా బలంగా నిలుస్తోంది. మా శాఖలు భారతదేశంలోని దక్షిణ రాష్ట్రాల అంతటా విస్తరించి ఉన్నాయి, అదే సమయంలో మా మూలాలు పురాతన సిద్ధ వైద్యుల భూమిలో స్థిరంగా ఉన్నాయి."
                            </p>
                            <p className="text-gray-600 text-xl leading-relaxed mb-8 font-medium">
                                మా నాయకుడు డాక్టర్ ఎస్.ఆర్. జయదురై, తన పూర్వీకుల అడుగుజాడలను అనుసరిస్తూ RJR హెర్బల్ హాస్పిటల్ స్థాపకుడిగా తన స్ఫూర్తిదాయకమైన ప్రయాణాన్ని ప్రారంభించారు. 'ఆరోగ్యకరమైన సమాజాన్ని నిర్మించడం' అనే RJR ఆశయానికి మొదటి బీజం మా గౌరవనీయ ఛైర్మన్ ముత్తాత గారి ద్వారా పడింది.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 gap-20">
                            {/* Generation 1 */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex flex-col md:flex-row gap-12 items-center"
                            >
                                <div className="w-full md:w-1/3">
                                    <div className="aspect-square bg-primary-50 rounded-[3rem] flex items-center justify-center text-6xl font-black text-primary-200 border border-primary-100">1st</div>
                                </div>
                                <div className="w-full md:w-2/3">
                                    <h3 className="text-3xl font-black text-primary-950 mb-6 font-sans text-left">మొదటి తరం (1850s)</h3>
                                    <p className="text-gray-600 text-lg leading-relaxed font-medium text-left">
                                        తమిళనాడుకు చెందిన వీరు 1850ల ప్రారంభంలో శ్రీలంక రాజకుటుంబాలకు, ఉన్నతాధికారులకు వైద్యుడిగా పనిచేశారు. వారి చికిత్సా విధానాలకు ముగ్ధులైన అక్కడి రాజకుటుంబీకులు వీరిని తమ ఆస్థాన వైద్యుడిగా నియమించుకున్నారు. స్వదేశంపై మమకారంతో తిరిగి వచ్చి తూత్తుకుడిలో పేద, ధనిక అనే తేడా లేకుండా అందరికీ వైద్యాన్ని అందుబాటులోకి తెచ్చారు.
                                    </p>
                                </div>
                            </motion.div>

                            {/* Generation 2 */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex flex-col md:flex-row-reverse gap-12 items-center"
                            >
                                <div className="w-full md:w-1/3">
                                    <div className="aspect-square bg-secondary-50 rounded-[3rem] flex items-center justify-center text-6xl font-black text-secondary-200 border border-secondary-100">2nd</div>
                                </div>
                                <div className="w-full md:w-2/3">
                                    <h3 className="text-3xl font-black text-primary-950 mb-6 font-sans text-left">రెండవ తరం (Early 1900s)</h3>
                                    <p className="text-gray-600 text-lg leading-relaxed font-medium text-left">
                                        డాక్టర్ ఎస్.ఆర్. జయదురై తాతగారు దీర్ఘకాలిక జలుబు, దగ్గు, ఆస్తమా మరియు ఎముకల చికిత్సలో నిపుణులు. "చికిత్స పొందండి, నయం చేసుకోండి మరియు వ్యాధి నుండి విముక్తి పొందండి" (GET TREATED, GET CURED and GET FREEDOM FROM THE DISEASE) అనే నినాదాన్ని వీరు రూపొందించారు.
                                    </p>
                                </div>
                            </motion.div>

                            {/* Generation 3 & 4 */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex flex-col md:flex-row gap-12 items-center"
                            >
                                <div className="w-full md:w-1/3">
                                    <div className="aspect-square bg-primary-50 rounded-[3rem] flex items-center justify-center text-6xl font-black text-primary-200 border border-primary-100">3 & 4</div>
                                </div>
                                <div className="w-full md:w-2/3">
                                    <h3 className="text-3xl font-black text-primary-950 mb-6 font-sans text-left">స్థాపన మరియు విస్తరణ</h3>
                                    <p className="text-gray-600 text-lg leading-relaxed font-medium text-left">
                                        మూడవ తరం వారు సోరియాసిస్, సోరియాటిక్ ఆర్థరైటిస్ వంటి క్లిష్టమైన కేసులను చేపట్టారు. నాలుగవ తరానికి చెందిన డాక్టర్ ఎస్.ఆర్. జయదురై గారు చెన్నైలో RJR హెర్బల్ హాస్పిటల్‌ను స్థాపించి, దక్షిణ భారతదేశం అంతటా శాఖలను విస్తరించారు. నాణ్యమైన మూలికలతో సొంతంగా మందుల తయారీని ప్రారంభించి, వైద్యాన్ని మరింత పటిష్టం చేశారు.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Achievements Section */}
            <section className="py-32 bg-primary-950 text-white relative">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
                        <div>
                            <div className="text-6xl font-black text-primary-500 mb-4">102+</div>
                            <div className="text-primary-200 font-bold uppercase tracking-widest text-sm">శాఖలు (Branches)</div>
                        </div>
                        <div>
                            <div className="text-6xl font-black text-primary-500 mb-4">300+</div>
                            <div className="text-primary-200 font-bold uppercase tracking-widest text-sm">వైద్యులు (Doctors)</div>
                        </div>
                        <div>
                            <div className="text-6xl font-black text-primary-500 mb-4">6M+</div>
                            <div className="text-primary-200 font-bold uppercase tracking-widest text-sm">రోగులు (Patients Treated)</div>
                        </div>
                        <div>
                            <div className="text-6xl font-black text-primary-500 mb-4">150+</div>
                            <div className="text-primary-200 font-bold uppercase tracking-widest text-sm">సంవత్సరాల వారసత్వం</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Recognition Section */}
            <section className="py-32 bg-white overflow-hidden">
                <div className="container mx-auto px-4 text-center">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-primary-50 p-12 rounded-[4rem] border border-primary-100 text-left"
                        >
                            <Users className="w-16 h-16 text-primary-700 mb-8" />
                            <h3 className="text-3xl font-black text-primary-950 mb-6 font-sans">మా వైద్య బృందం</h3>
                            <p className="text-gray-600 text-lg leading-relaxed font-medium">
                                RJR వైద్యులందరూ BSMS, BAMS, MD అర్హత కలిగిన వారు. వీరు ప్రతి సంవత్సరం 650+ గంటల CME (Continuing Medical Education) ప్రోగ్రామ్‌ల ద్వారా తమ నైపుణ్యాలను నిరంతరం మెరుగుపరుచుకుంటారు. సీనియర్ వైద్యుల పర్యవేక్షణలో అత్యంత క్లిష్టమైన కేసులకు కూడా సరైన పరిష్కారం చూపుతారు.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-secondary-50 p-12 rounded-[4rem] border border-secondary-100 text-left"
                        >
                            <HeartPulse className="w-16 h-16 text-secondary-700 mb-8" />
                            <h3 className="text-3xl font-black text-primary-950 mb-6 font-sans">ప్రపంచవ్యాప్త సేవలు</h3>
                            <p className="text-gray-600 text-lg leading-relaxed font-medium">
                                కేవలం భారతదేశమే కాకుండా అమెరికా, బ్రిటన్, మలేషియా, సింగపూర్, కెనడా మరియు శ్రీలంక వంటి దేశాల నుండి 6 మిలియన్లకు పైగా రోగులు మా వద్ద చికిత్స పొంది ఆరోగ్యవంతులు అయ్యారు. ప్రపంచవ్యాప్తంగా భారతీయ సాంప్రదాయ వైద్యం పట్ల నమ్మకాన్ని కలిగించడమే మా దార్శనికత.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto bg-primary-950 p-16 rounded-[4rem] text-white relative shadow-2xl"
                    >
                        <Award className="w-20 h-20 text-primary-500 mx-auto mb-8" />
                        <h2 className="text-4xl font-black mb-8 font-sans">గుర్తింపు మరియు గౌరవం</h2>
                        <p className="text-xl text-primary-100 leading-relaxed font-medium mb-12 italic">
                            "తమిళనాడు ప్రభుత్వ ఆరోగ్య శాఖ మరియు ఇండియన్ ఎక్స్‌ప్రెస్ సంయుక్తంగా RJR హెర్బల్ హాస్పిటల్‌ను 'సాంప్రదాయ వైద్యంలో ఉత్తమ ఆసుపత్రి'గా గుర్తించి గౌరవించాయి."
                        </p>
                        <div className="w-24 h-1.5 bg-primary-500 mx-auto"></div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

