"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

// Color mapping - strictly using brand colors
const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; bgHover: string; text: string; textHover: string; border: string }> = {
        primary: { bg: "bg-primary-50", bgHover: "bg-primary-600", text: "text-primary-700", textHover: "text-primary-600", border: "border-primary-100" },
        secondary: { bg: "bg-secondary-50", bgHover: "bg-secondary-600", text: "text-secondary-700", textHover: "text-secondary-600", border: "border-secondary-100" },
    };
    return color === "secondary" ? colors.secondary : colors.primary;
};

const treatmentsList = [
    {
        title: "మోకాళ్ళ నొప్పులు",
        subtitle: "Arthritis & Joint Pain",
        desc: "కీళ్ల నొప్పులు, వాపు మరియు బిగుతును తగ్గించి కదలికలను సులభతరం చేసే శాశ్వత పరిష్కారం. శస్త్రచికిత్స లేకుండా ఆయుర్వేద వైద్యం.",
        icon: "/images/arthritis.png",
        tags: ["కీళ్ళ నొప్పి", "వాపు", "కదలికలు"],
        color: "primary"
    },
    {
        title: "ఆస్తమా",
        subtitle: "Respiratory Disorders",
        desc: "శ్వాసనాళాల సున్నితత్వాన్ని మరియు వాపును తగ్గించే ప్రత్యేక మూలికా మందులు. ఇన్హేలర్ల అవసరం లేకుండా శాశ్వత ఉపశమనం.",
        icon: "/images/astma.png",
        tags: ["శ్వాస", "అలర్జీ", "ఊపిరితిత్తులు"],
        color: "secondary"
    },
    {
        title: "సొరియాసిస్",
        subtitle: "Psoriasis & Skin",
        desc: "చర్మంపై ఎర్రటి మచ్చలు, దురద మరియు పొలుసులను తగ్గించి, వ్యాధిని మూలాల నుండి నయం చేసే సురక్షితమైన చికిత్స.",
        icon: "/images/psoriasis.png",
        tags: ["చర్మం", "దురద", "రాషెస్"],
        color: "primary"
    },
    {
        title: "మధుమేహం",
        subtitle: "Diabetes Management",
        desc: "రక్తంలో గ్లూకోజ్ స్థాయిలను అదుపులో ఉంచి, ప్యాంక్రియాస్‌ను ఉత్తేజితం చేసే ప్రత్యేక సిద్ధ మరియు ఆయుర్వేద చికిత్సలు.",
        icon: "/images/diabetes.png",
        tags: ["షుగర్", "ఇన్సులిన్", "ఆహారం"],
        color: "secondary"
    },
    {
        title: "సైనసైటిస్",
        subtitle: "Sinusitis Care",
        desc: "ముక్కులో శ్లేష్మం పేరుకుపోవడం, తలనొప్పి మరియు ముఖంపై ఒత్తిడిని తగ్గించే ఆపరేషన్ లేని మూలికా పరిష్కారం.",
        icon: "/images/psoriasis.png",
        tags: ["సైనస్", "తలనొప్పి", "ముక్కు దిబ్బడ"],
        color: "primary"
    },
    {
        title: "పిసిఓడి / పిసిఓఎస్",
        subtitle: "PCOD / PCOS Care",
        desc: "స్త్రీలలో హార్మోన్ల సమతుల్యతను కాపాడి, క్రమరహిత పీరియడ్స్ మరియు ఇతర సమస్యలను సహజంగా పరిష్కరిస్తాము.",
        icon: "/images/pcod12.png",
        tags: ["పీరియడ్స్", "హార్మోన్లు", "స్త్రీ ఆరోగ్యం"],
        color: "secondary"
    },
    {
        title: "సంతానలేమి",
        subtitle: "Infertility Solutions",
        desc: "స్త్రీ మరియు పురుషులకు ప్రత్యేక మూలికా చికిత్సలు. గర్భాశయ సమస్యలు మరియు వీర్యకణాల లోపాన్ని సహజంగా సరిదిద్దుతాము.",
        icon: "/images/infertility.png",
        tags: ["సంతానం", "సహజ సిద్ధం", "గర్భాశయం"],
        color: "primary"
    },
    {
        title: "కిడ్నీ రాళ్ళు",
        subtitle: "Kidney Stones",
        desc: "ఆపరేషన్ లేకుండా మూలికా ఫార్ములాల ద్వారా కిడ్నీలోని రాళ్ళను కరిగించి సహజంగా బయటకు పంపుతాము.",
        icon: "/images/solution.png",
        tags: ["రాళ్ళు", "కిడ్నీ", "నొప్పి లేని చికిత్స"],
        color: "secondary"
    },
    {
        title: "వెన్నునొప్పి",
        subtitle: "Spinal & Back Care",
        desc: "డిస్క్ సమస్యలు, సయాటికా మరియు తీవ్రమైన వెన్నునొప్పికి కటి బస్తి మరియు ప్రత్యేక మసాజ్ థెరపీలు.",
        icon: "/images/disc bulge.png",
        tags: ["వెన్నునొప్పి", "డిస్క్", "సయాటికా"],
        color: "primary"
    },
    {
        title: "జుట్టు సంరక్షణ",
        subtitle: "Hair Care Solutions",
        desc: "జుట్టు రాలడం, చుండ్రు మరియు జుట్టు తెల్లబడటం వంటి సమస్యలకు ప్రత్యేక నూనెలు మరియు మందులు.",
        icon: "/images/pcod1.png",
        tags: ["జుట్టు పెరుగుదల", "చుండ్రు", "కుదుళ్ళు"],
        color: "secondary"
    },
    {
        title: "జీర్ణక్రియ సమస్యలు",
        subtitle: "Digestive Care",
        desc: "అజీర్ణం, గ్యాస్, ఎసిడిటీ మరియు మలబద్ధకం వంటి సమస్యలకు శరీర ప్రక్షాళన మరియు మూలికా చికిత్స.",
        icon: "/images/solution.png",
        tags: ["ఎసిడిటీ", "గ్యాస్", "జీర్ణశక్తి"],
        color: "primary"
    },
    {
        title: "థైరాయిడ్",
        subtitle: "Thyroid Disorders",
        desc: "హైపో మరియు హైపర్ థైరాయిడిజం సమస్యలకు హార్మోన్లను సమతుల్యం చేసే సహజ సిద్ధమైన చికిత్స.",
        icon: "/images/thyroid.png",
        tags: ["హార్మోన్లు", "థైరాయిడ్", "శక్తి"],
        color: "secondary"
    }
];

export default function TreatmentsPage() {
    return (
        <main className="min-h-screen bg-white text-black font-sans">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-primary-950 text-white py-32 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(204,34,32,0.3),transparent_50%)]"></div>
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>
                
                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-7xl font-black mb-8 font-sans italic">మా <span className="text-secondary">చికిత్సలు</span></h1>
                        <p className="text-xl md:text-2xl text-primary-200 leading-relaxed font-medium max-w-3xl mx-auto font-sans">
                            ఆయుర్వేద మరియు సిద్ధ వైద్యంలో 150 ఏళ్లకు పైగా విశిష్ట అనుభవం.
                        </p>
                        <div className="flex flex-wrap justify-center gap-6 mt-12">
                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10">
                                <CheckCircle2 className="text-secondary" size={20} />
                                <span className="font-bold text-sm">100% సహజ సిద్ధమైనది</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10">
                                <CheckCircle2 className="text-secondary" size={20} />
                                <span className="font-bold text-sm">పక్క ప్రభావాలు ఉండవు</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10">
                                <CheckCircle2 className="text-secondary" size={20} />
                                <span className="font-bold text-sm">అనుభవజ్ఞులైన వైద్యులు</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Treatments Grid */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-primary-950 mb-6 font-sans">మా సంపూర్ణ చికిత్సల జాబితా</h2>
                        <div className="w-24 h-1.5 bg-primary-600 mx-auto mb-6"></div>
                        <p className="text-lg text-gray-500 font-bold uppercase tracking-[0.2em] font-sans">రుజువైన ఆయుర్వేద పరిష్కారాలు</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {treatmentsList.map((item, index) => {
                            const colorClasses = getColorClasses(item.color);
                            return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className={`bg-white group rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border ${colorClasses.border} flex flex-col hover:-translate-y-3`}
                            >
                                <div className="p-8 pb-4 relative">
                                    <div className={`absolute top-6 right-6 w-12 h-12 ${colorClasses.bg} ${colorClasses.text} rounded-2xl flex items-center justify-center font-black text-lg group-hover:${colorClasses.bgHover} group-hover:text-white transition-colors`}>
                                        {index + 1 < 10 ? `0${index + 1}` : index + 1}
                                    </div>
                                    
                                    <div className={`w-20 h-20 ${colorClasses.bg} rounded-[1.5rem] flex items-center justify-center mb-6 group-hover:${colorClasses.bgHover} transition-all duration-500 group-hover:rotate-6 overflow-hidden p-3 shadow-inner`}>
                                        <img
                                            src={item.icon}
                                            alt={item.title}
                                            className="w-full h-full object-contain group-hover:brightness-0 group-hover:invert transition-all duration-500"
                                        />
                                    </div>
                                    
                                    <h3 className="text-2xl font-black text-primary-950 mb-2 font-sans">{item.title}</h3>
                                    <p className={`text-xs ${colorClasses.text} font-black uppercase tracking-[0.2em] mb-4 font-sans`}>{item.subtitle}</p>
                                    <p className="text-gray-600 leading-relaxed mb-6 italic font-sans">"{item.desc}"</p>
                                </div>

                                <div className="p-8 pt-0 mt-auto">
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {item.tags.map((tag, i) => (
                                            <span key={i} className={`px-4 py-1.5 ${colorClasses.bg} ${colorClasses.text} text-[10px] font-black uppercase rounded-full transition-colors font-sans`}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <Link href="/contact" className={`w-full py-4 rounded-2xl border-2 ${colorClasses.border} ${colorClasses.textHover} font-black text-sm uppercase tracking-widest hover:bg-primary-600 hover:text-white hover:border-primary-600 transition-all flex items-center justify-center gap-2 group font-sans`}>
                                        మరింత తెలుసుకోండి <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-primary-950 mb-6 font-sans">RJR ఆసుపత్రిని ఎందుకు ఎంచుకోవాలి?</h2>
                        <div className="w-24 h-1.5 bg-primary-600 mx-auto mb-6"></div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: "🏥", title: "1874 నుండి అనుభవం", desc: "సిద్ధ మరియు ఆయుర్వేద వైద్యంలో 5 తరాల అనుభవం మరియు విశ్వసనీయత." },
                            { icon: "👨‍⚕️", title: "నిపుణులైన వైద్యులు", desc: "BAMS, BSMS మరియు BNYS పూర్తి చేసిన అనుభవజ్ఞులైన వైద్యుల బృందం." },
                            { icon: "🌿", title: "100% సహజ సిద్ధం", desc: "ఎటువంటి పక్క ప్రభావాలు లేని స్వచ్ఛమైన మూలికా మందులతో శాశ్వత పరిష్కారం." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-primary-50/50 p-10 rounded-[3rem] text-center hover:bg-primary-50 transition-colors border border-primary-100 font-sans"
                            >
                                <div className="text-5xl mb-6">{item.icon}</div>
                                <h3 className="text-2xl font-black text-primary-950 mb-4 font-sans">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed font-sans">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-primary-700/30 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-800/30 rounded-full blur-3xl"></div>
                </div>
                
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl md:text-6xl font-black mb-6 font-sans">ఆరోగ్య ప్రయాణాన్ని ఈరోజే ప్రారంభించండి</h2>
                        <p className="text-xl text-primary-200 mb-10 max-w-2xl mx-auto font-sans">
                            మా నిపుణులైన వైద్యులను సంప్రదించండి మరియు సహజ సిద్ధమైన చికిత్సతో సంపూర్ణ ఆరోగ్యాన్ని పొందండి.
                        </p>
                        <div className="flex flex-col md:flex-row gap-6 justify-center font-sans">
                            <Link href="/appointment" className="bg-primary-600 text-white px-10 py-5 rounded-full font-black text-lg uppercase tracking-widest hover:bg-primary-500 transition-all shadow-2xl hover:shadow-primary-700/30 hover:-translate-y-2 flex items-center justify-center gap-3 font-sans">
                                <PhoneCall size={20} />
                                అపాయింట్‌మెంట్ బుక్ చేసుకోండి
                            </Link>
                            <Link href="/contact" className="bg-white text-primary-950 px-10 py-5 rounded-full font-black text-lg uppercase tracking-widest hover:bg-primary-50 transition-all shadow-2xl flex items-center justify-center gap-3 font-sans">
                                <CheckCircle2 size={20} />
                                ఉచిత సంప్రదింపులు
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
