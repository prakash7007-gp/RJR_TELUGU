import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send, Clock, Calendar } from "lucide-react";

export default function Contact() {
    return (
        <main className="min-h-screen bg-white text-black font-sans">
            <Navbar />

            {/* Contact Hero */}
            <section className="bg-red-900 text-white py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-5xl font-extrabold mb-6">మమ్మల్ని సంప్రదించండి</h1>
                    <p className="text-xl text-red-100 max-w-2xl mx-auto leading-relaxed">
                        మీ ఆరోగ్య సమస్యలకు శాశ్వత పరిష్కారం కోసం ఈరోజే మా నిపుణులను సంప్రదించండి.
                    </p>
                </div>
            </section>

            <section className="py-24 bg-red-50/30">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Contact Info Card */}
                        <div className="space-y-10">
                            <div>
                                <h2 className="text-4xl font-bold text-red-950 mb-6">సంప్రదింపు వివరాలు</h2>
                                <p className="text-gray-600 mb-10 text-lg italic">
                                    "మేము మీ కాల్ కోసం ఎదురుచూస్తున్నాము. ఆరోగ్యమే మహాభాగ్యం."
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-white p-8 rounded-[30px] shadow-sm border border-red-100 hover:shadow-xl transition-shadow group">
                                        <div className="w-14 h-14 bg-red-50 text-red-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-700 group-hover:text-white transition-colors">
                                            <Phone size={28} />
                                        </div>
                                        <h3 className="font-bold text-xl mb-4 text-red-950">ఫోన్ సంఖ్యలు</h3>
                                        <div className="space-y-1 text-gray-600 font-medium">
                                            <p>+91 78711 11115</p>
                                            <p>+91 85911 22222</p>
                                        </div>
                                    </div>
                                    <div className="bg-white p-8 rounded-[30px] shadow-sm border border-red-100 hover:shadow-xl transition-shadow group">
                                        <div className="w-14 h-14 bg-red-50 text-red-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-700 group-hover:text-white transition-colors">
                                            <Mail size={28} />
                                        </div>
                                        <h3 className="font-bold text-xl mb-4 text-red-950">ఇమెయిల్</h3>
                                        <div className="space-y-1 text-gray-600 font-medium">
                                            <p className="text-sm">info@rjrherbal.com</p>
                                        </div>
                                    </div>
                                    <div className="bg-white p-8 rounded-[30px] shadow-sm border border-red-100 hover:shadow-xl transition-shadow group">
                                        <div className="w-14 h-14 bg-red-50 text-red-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-700 group-hover:text-white transition-colors">
                                            <Clock size={28} />
                                        </div>
                                        <h3 className="font-bold text-xl mb-4 text-red-950">పనివేళలు</h3>
                                        <p className="text-gray-600 font-medium whitespace-nowrap">ఉదయం 9:00 - రాత్రి 8:00</p>
                                    </div>
                                    <div className="bg-white p-8 rounded-[30px] shadow-sm border border-red-100 hover:shadow-xl transition-shadow group">
                                        <div className="w-14 h-14 bg-red-50 text-red-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-700 group-hover:text-white transition-colors">
                                            <Calendar size={28} />
                                        </div>
                                        <h3 className="font-bold text-xl mb-4 text-red-950">అన్ని రోజులు</h3>
                                        <p className="text-gray-600 font-medium">ఆదివారం కూడా తెరవబడును</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-red-900 rounded-[40px] p-10 text-white relative overflow-hidden group shadow-2xl shadow-red-200">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                                <div className="relative z-10">
                                    <h3 className="text-3xl font-bold mb-4">నేరుగా మమ్మల్ని కలవండి</h3>
                                    <p className="text-red-200 mb-8 leading-relaxed">
                                        హైదరాబాద్: అమీర్‌పేట్ మెయిన్ రోడ్, ఎస్‌ఆర్ నగర్ మెట్రో స్టేషన్ దగ్గర.
                                    </p>
                                    <button className="flex items-center gap-2 bg-white text-red-900 px-8 py-3 rounded-full font-bold hover:bg-red-50 transition-all">
                                        <MapPin size={18} /> లోకేషన్ చూడండి
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-red-100 border border-red-100">
                            <div className="mb-10 text-center lg:text-left">
                                <h2 className="text-3xl font-bold text-red-950 mb-2">అపాయింట్‌మెంట్ బుక్ చేయండి</h2>
                                <p className="text-gray-500 font-medium">మీ వివరాలను ఇక్కడ నమోదు చేయండి</p>
                            </div>

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">మీ పేరు</label>
                                        <input type="text" className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-6 py-4 focus:outline-none focus:border-red-700 focus:bg-white transition-all font-bold" placeholder="Full Name" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">ఫోన్ నంబర్</label>
                                        <input type="tel" className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-6 py-4 focus:outline-none focus:border-red-700 focus:bg-white transition-all font-bold" placeholder="+91 00000 00000" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">ఆరోగ్య సమస్య</label>
                                    <select className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-6 py-4 focus:outline-none focus:border-red-700 focus:bg-white transition-all font-bold appearance-none">
                                        <option>సమస్యను ఎంచుకోండి</option>
                                        <option>Psoriasis (సోరియాసిస్)</option>
                                        <option>Asthma (ఆస్తమా)</option>
                                        <option>Arthritis (కీళ్ళ వాతం)</option>
                                        <option>Other (ఇతరములు)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">సందేశం</label>
                                    <textarea className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-6 py-5 h-40 focus:outline-none focus:border-red-700 focus:bg-white transition-all font-bold" placeholder="Tell us about your issue..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-red-700 text-white font-black uppercase tracking-[0.2em] py-5 rounded-2xl hover:bg-red-800 transition-all shadow-xl shadow-red-200 flex items-center justify-center gap-3 active:scale-[0.98]">
                                    సమర్పించండి <Send size={18} />
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}


