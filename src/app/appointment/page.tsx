"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Phone, CheckCircle2, User, MapPin, Calendar, MessageSquare, ChevronRight, Sparkles, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const states = [
    "Andhra Pradesh", "Telangana", "Tamil Nadu", "Karnataka", "Maharashtra", "Other"
];

const branches: Record<string, string[]> = {
    "Tamil Nadu": ["Chennai T.Nagar", "Madurai", "Coimbatore", "Trichy", "Salem", "Tirunelveli"],
    "Telangana": ["Hyderabad Ameerpet", "Hyderabad Dilsukhnagar", "Warangal", "Nizamabad"],
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Rajamahendravaram"],
    "Karnataka": ["Bengaluru Malleshwaram", "Bengaluru Jayanagar", "Mysuru", "Hubballi"],
    "Maharashtra": ["Mumbai Dadar (Consultation)", "Pune"],
    "Other": ["Online Consultation"]
};

export default function AppointmentPage() {
    const [selectedState, setSelectedState] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (isSubmitted) {
        return (
            <main className="min-h-screen bg-white">
                <Navbar />
                <section className="py-40 container mx-auto px-4 text-center">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="max-w-2xl mx-auto bg-primary-50 p-20 rounded-[4rem] border border-primary-100 shadow-2xl shadow-primary-100"
                    >
                        <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-10 shadow-xl shadow-primary-200">
                            <CheckCircle2 size={48} className="text-white" />
                        </div>
                        <h2 className="text-4xl font-black text-primary-950 mb-6 italic">ధన్యవాదాలు! <br /><span className="not-italic text-3xl">(Thank You!)</span></h2>
                        <p className="text-xl text-primary-800 font-medium leading-relaxed mb-10">
                            Your appointment request has been received. Our health consultants will contact you shortly to confirm the date and time.
                        </p>
                        <button 
                            onClick={() => setIsSubmitted(false)}
                            className="bg-primary-600 text-white px-10 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary-700 transition-all shadow-lg"
                        >
                            Return to Home
                        </button>
                    </motion.div>
                </section>
                <Footer />
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white text-black font-sans">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-primary-950 text-white py-32 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/30 rounded-full blur-3xl -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-600/30 rounded-full blur-3xl -ml-16 -mb-16"></div>
                </div>
                
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-7xl font-black mb-8 italic">అపాయింట్‌మెంట్ <br /><span className="text-primary-500 not-italic">బుక్ చేయండి</span></h1>
                        <p className="text-xl text-primary-200 font-medium uppercase tracking-[0.3em] mb-12">(Book Your Appointment)</p>
                        <p className="text-xl text-primary-100/80 max-w-2xl mx-auto leading-relaxed italic">
                            Discover the path to holistic healing. Fill out the form below and start your journey with our expert herbal doctors.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Booking Form Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-20">
                        {/* Information Grid */}
                        <div className="lg:w-5/12">
                            <h2 className="text-4xl font-black text-primary-950 mb-10 leading-tight">త్వరితగతిన <br /><span className="text-primary-600">పరిష్కారం కోసం</span></h2>
                            <div className="space-y-12">
                                {[
                                    { icon: <Phone size={24} />, title: "తక్షణ సంప్రదింపు", sub: "Instant Call", info: "044 4006 4006", color: "bg-red-50 text-red-600" },
                                    { icon: <Sparkles size={24} />, title: "ప్రకృతి చికిత్స", sub: "Natural Care", info: "100% Herbal No Side Effects", color: "bg-secondary-50 text-secondary-600" },
                                    { icon: <Calendar size={24} />, title: "సమయం", sub: "Availability", info: "9:00 AM - 7:00 PM (Daily)", color: "bg-primary-50 text-primary-600" }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-8 group">
                                        <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform ${item.color}`}>
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div className="font-black text-xl text-primary-950 mb-1">{item.title}</div>
                                            <div className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-2">{item.sub}</div>
                                            <div className="text-gray-600 italic">{item.info}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-16 p-10 bg-primary-50 rounded-[3rem] border border-primary-100 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-primary-200/20 rounded-full blur-2xl -mr-8 -mt-8"></div>
                                <h3 className="text-2xl font-black text-primary-950 mb-4">నిపుణులైన వైద్యులు</h3>
                                <p className="text-gray-600 leading-relaxed font-bold italic mb-6">"మా 500+ మంది అనుభవజ్ఞులైన వైద్యుల బృందం మీకు అద్భుతమైన సేవలను అందిస్తుంది."</p>
                                <div className="flex -space-x-4">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-14 h-14 rounded-full border-4 border-white bg-gray-200 overflow-hidden shadow-xl shadow-primary-950/10">
                                            <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Doctor" />
                                        </div>
                                    ))}
                                    <div className="w-14 h-14 rounded-full border-4 border-white bg-primary-600 flex items-center justify-center text-white text-[10px] font-black">
                                        500+
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Card */}
                        <div className="lg:w-7/12">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-gray-100 relative group"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-bl-[10rem] -z-0"></div>
                                <form onSubmit={handleSubmit} className="relative z-10 space-y-10">
                                    {/* Name Input */}
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 px-2">మీ పేరు (Your Name)</label>
                                        <div className="relative group">
                                            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-primary-300 group-focus-within:text-primary-600 transition-colors" size={20} />
                                            <input required type="text" placeholder="John Doe" className="w-full bg-gray-50 border-2 border-transparent focus:border-primary-600 focus:bg-white p-6 pl-16 rounded-[2rem] outline-none transition-all font-bold text-lg" />
                                        </div>
                                    </div>

                                    {/* Phone & State In Row */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 px-2">ఫోన్ నంబర్ (Phone Number)</label>
                                            <div className="relative group">
                                                <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-primary-300 group-focus-within:text-primary-600 transition-colors" size={20} />
                                                <input required type="tel" placeholder="+91 00000 00000" className="w-full bg-gray-50 border-2 border-transparent focus:border-primary-600 focus:bg-white p-6 pl-16 rounded-[2rem] outline-none transition-all font-bold text-lg" />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 px-2">రాష్ట్రం (Select State)</label>
                                            <div className="relative group cursor-pointer">
                                                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-primary-300 pointer-events-none" size={20} />
                                                <select 
                                                    required 
                                                    onChange={(e) => setSelectedState(e.target.value)}
                                                    className="w-full bg-gray-50 border-2 border-transparent focus:border-primary-600 focus:bg-white p-6 pl-16 rounded-[2rem] outline-none transition-all font-bold text-lg appearance-none cursor-pointer"
                                                >
                                                    <option value="">Select State</option>
                                                    {states.map(s => <option key={s} value={s}>{s}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Branch Select */}
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 px-2">శాఖ (Select Branch)</label>
                                        <div className="relative group cursor-pointer">
                                            <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-primary-300 pointer-events-none" size={20} />
                                            <select 
                                                required 
                                                className="w-full bg-gray-50 border-2 border-transparent focus:border-primary-600 focus:bg-white p-6 pl-16 rounded-[2rem] outline-none transition-all font-bold text-lg appearance-none cursor-pointer disabled:opacity-50"
                                                disabled={!selectedState}
                                            >
                                                <option value="">Select Branch</option>
                                                {selectedState && branches[selectedState]?.map(b => <option key={b} value={b}>{b}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 px-2">సందేశం (Message - Optional)</label>
                                        <div className="relative">
                                            <MessageSquare className="absolute left-6 top-8 text-primary-300" size={20} />
                                            <textarea rows={4} placeholder="Description of your health concern..." className="w-full bg-gray-50 border-2 border-transparent focus:border-primary-600 focus:bg-white p-6 pl-16 rounded-[2rem] outline-none transition-all font-bold text-lg resize-none"></textarea>
                                        </div>
                                    </div>

                                    <button 
                                        type="submit"
                                        className="w-full bg-primary-950 text-white p-8 rounded-[2rem] font-black text-sm uppercase tracking-[0.4em] hover:bg-primary-600 hover:shadow-2xl shadow-primary-950/20 active:scale-95 transition-all flex items-center justify-center gap-4 group"
                                    >
                                        అపాయింట్‌మెంట్ పంపండి <Send size={18} className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
