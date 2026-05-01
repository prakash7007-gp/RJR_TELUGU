"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Clock, ChevronRight, Globe, Search } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const states = [
    { id: "tn", name: "Tamil Nadu", count: 48 },
    { id: "ap", name: "Andhra Pradesh", count: 22 },
    { id: "ts", name: "Telangana", count: 18 },
    { id: "ka", name: "Karnataka", count: 12 },
    { id: "mh", name: "Maharashtra", count: 2 },
];

const branchesData: Record<string, any[]> = {
    tn: [
        { city: "Chennai (T.Nagar)", address: "No. 10, Rohini Street, T.Nagar, Chennai - 600017", phone: "044 4006 4006", timing: "9:00 AM - 7:00 PM" },
        { city: "Madurai", address: "No. 45, Byepass Road, Madurai - 625010", phone: "0452 4391212", timing: "9:00 AM - 7:00 PM" },
        { city: "Coimbatore", address: "No. 12, Grey Town, Coimbatore - 641018", phone: "0422 4391212", timing: "9:00 AM - 7:00 PM" },
        { city: "Trichy", address: "No. 8, Salai Road, Woraiyur, Trichy - 620003", phone: "0431 4006400", timing: "9:00 AM - 7:00 PM" },
    ],
    ap: [
        { city: "Visakhapatnam", address: "D.No. 47-10-31, 2nd Lane, Dwaraka Nagar, Vizag - 530016", phone: "0891 2736222", timing: "9:00 AM - 7:00 PM" },
        { city: "Vijayawada", address: "Opp. PWD Grounds, MG Road, Vijayawada - 520002", phone: "0866 2576222", timing: "9:00 AM - 7:00 PM" },
        { city: "Tirupati", address: "Beside Srinivasam, Tirupati - 517501", phone: "0877 2226222", timing: "9:00 AM - 7:00 PM" },
    ],
    ts: [
        { city: "Hyderabad (Ameerpet)", address: "D.No. 7-1-621/552, Near Mythrivanam, Ameerpet, Hyderabad - 500038", phone: "040 40064006", timing: "9:00 AM - 7:00 PM" },
        { city: "Hyderabad (Dilsukhnagar)", address: "Beside CMR Shopping Mall, Dilsukhnagar, Hyderabad - 500060", phone: "040 24066222", timing: "9:00 AM - 7:00 PM" },
        { city: "Warangal", address: "Opp. MGM Hospital, Warangal - 506002", phone: "0870 2446222", timing: "9:00 AM - 7:00 PM" },
    ],
    ka: [
        { city: "Bengaluru (Malleshwaram)", address: "No. 12, 8th Main, Malleshwaram, Bengaluru - 560003", phone: "080 41236222", timing: "9:00 AM - 7:00 PM" },
        { city: "Mysuru", address: "Beside Jaganmohan Palace, Mysuru - 570004", phone: "0821 2426222", timing: "9:00 AM - 7:00 PM" },
    ],
    mh: [
        { city: "Mumbai", address: "Coming Soon - Dadar West", phone: "044 4006 4006", timing: "Consultation Only" },
    ]
};

export default function BranchesPage() {
    const [selectedState, setSelectedState] = useState("tn");

    return (
        <main className="min-h-screen bg-white text-black font-sans">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-primary-950 text-white py-32 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(204,34,32,0.3),transparent_50%)]"></div>
                    <Globe className="absolute -right-20 -bottom-20 w-96 h-96 text-primary-500 opacity-20 rotate-12" />
                </div>
                
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-7xl font-black mb-8 italic">మా <span className="text-primary-500 not-italic">శాఖలు</span></h1>
                        <p className="text-xl text-primary-200 font-medium uppercase tracking-[0.3em] mb-12">(Our Branches Across India)</p>
                        <p className="text-xl text-primary-100/80 max-w-2xl mx-auto leading-relaxed">
                            RJR Herbal Hospitals has a widespread presence with over 100+ branches dedicated to bringing natural healing to your doorstep.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Filter & Search Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* State Sidebar */}
                        <div className="w-full lg:w-1/3">
                            <div className="sticky top-32">
                                <h2 className="text-3xl font-black text-primary-950 mb-8 flex items-center gap-4">
                                    <MapPin className="text-primary-600" />
                                    రాష్ట్రాల వారీగా 
                                </h2>
                                <div className="space-y-4">
                                    {states.map((state) => (
                                        <button
                                            key={state.id}
                                            onClick={() => setSelectedState(state.id)}
                                            className={`w-full p-6 rounded-3xl flex items-center justify-between transition-all border ${
                                                selectedState === state.id 
                                                ? "bg-primary-600 text-white shadow-xl shadow-primary-600/20 border-primary-600 translate-x-2" 
                                                : "bg-white text-gray-700 hover:bg-primary-50 border-gray-100"
                                            }`}
                                        >
                                            <div className="flex flex-col items-start">
                                                <span className="font-black text-lg">{state.name}</span>
                                                <span className={`text-[10px] font-bold uppercase tracking-widest ${selectedState === state.id ? "text-primary-200" : "text-gray-400"}`}>
                                                    {state.count} Locations
                                                </span>
                                            </div>
                                            <ChevronRight className={selectedState === state.id ? "text-white" : "text-gray-300"} />
                                        </button>
                                    ))}
                                </div>
                                
                                <div className="mt-12 p-8 bg-primary-950 rounded-[3rem] text-white overflow-hidden relative group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                                    <h3 className="text-2xl font-black mb-4 relative z-10">మీ దగ్గరలోని శాఖ దొరకలేదా?</h3>
                                    <p className="text-primary-200 text-sm mb-8 relative z-10">చింతించకండి, మా హెల్ప్ లైన్ కి కాల్ చేయండి, మేము మీకు సహాయం చేస్తాము.</p>
                                    <a href="tel:04440064006" className="inline-flex items-center gap-3 bg-white text-primary-950 px-8 py-3 rounded-full font-black text-sm uppercase tracking-widest hover:bg-primary-50 transition-all relative z-10">
                                        <Phone size={16} /> 044 4006 4006
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Branches Grid */}
                        <div className="w-full lg:w-2/3">
                            <div className="bg-white p-4 rounded-[2.5rem] shadow-sm mb-12 flex items-center gap-4 border border-gray-100">
                                <div className="p-3 bg-primary-50 rounded-2xl text-primary-600">
                                    <Search size={24} />
                                </div>
                                <input 
                                    type="text" 
                                    placeholder="Search by city or area..." 
                                    className="flex-1 bg-transparent border-none outline-none font-bold text-lg p-2"
                                />
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedState}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                                >
                                    {branchesData[selectedState].map((branch, index) => (
                                        <motion.div
                                            key={index}
                                            whileHover={{ y: -5 }}
                                            className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all group"
                                        >
                                            <div className="flex items-start justify-between mb-8">
                                                <div className="p-5 bg-primary-50 rounded-3xl text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all duration-500">
                                                    <MapPin size={28} />
                                                </div>
                                                <div className="text-[10px] bg-green-50 text-green-700 px-4 py-1.5 rounded-full font-black uppercase tracking-widest">Open Now</div>
                                            </div>
                                            <h3 className="text-2xl font-black text-primary-950 mb-4">{branch.city}</h3>
                                            <p className="text-gray-500 font-medium mb-8 leading-relaxed italic">
                                                {branch.address}
                                            </p>
                                            <div className="space-y-4 pt-8 border-t border-gray-50">
                                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                                    <Phone size={16} className="text-primary-500" />
                                                    <span className="font-bold">{branch.phone}</span>
                                                </div>
                                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                                    <Clock size={16} className="text-primary-500" />
                                                    <span className="font-bold">{branch.timing}</span>
                                                </div>
                                            </div>
                                            <Link href="/appointment" className="mt-10 w-full py-4 rounded-2xl bg-primary-50 text-primary-600 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-primary-600 hover:text-white transition-all">
                                                Book Appointment <ChevronRight size={16} />
                                            </Link>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Placeholder Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="bg-primary-50 rounded-[4rem] p-12 lg:p-24 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 relative z-10">
                            <h2 className="text-4xl md:text-6xl font-black text-primary-950 mb-8 leading-tight">
                                భారతదేశం అంతటా <br /><span className="text-primary-600">విస్తరిస్తున్నాము</span>
                            </h2>
                            <p className="text-xl text-gray-600 mb-10 leading-relaxed font-medium">
                                RJR Herbal Hospitals network is continuously growing. We aim to make traditional healing accessible to everyone across the continent.
                            </p>
                            <div className="flex items-center gap-8">
                                <div>
                                    <div className="text-4xl font-black text-primary-600 mb-1">100+</div>
                                    <div className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Locations</div>
                                </div>
                                <div className="w-px h-12 bg-gray-200"></div>
                                <div>
                                    <div className="text-4xl font-black text-primary-600 mb-1">5+</div>
                                    <div className="text-[10px] font-black uppercase text-gray-400 tracking-widest">States</div>
                                </div>
                                <div className="w-px h-12 bg-gray-200"></div>
                                <div>
                                    <div className="text-4xl font-black text-primary-600 mb-1">500+</div>
                                    <div className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Doctors</div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2 relative">
                            <div className="aspect-square bg-white rounded-full shadow-2xl flex items-center justify-center p-12 relative">
                                <div className="absolute inset-0 bg-primary-100 rounded-full animate-ping opacity-20"></div>
                                <MapPin size={100} className="text-primary-600 relative z-10" />
                                <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-primary-500 rounded-full"></div>
                                <div className="absolute bottom-1/4 left-1/4 w-6 h-6 bg-primary-400 rounded-full"></div>
                                <div className="absolute top-1/2 left-10 w-3 h-3 bg-primary-300 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
