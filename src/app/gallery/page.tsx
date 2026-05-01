"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Camera, Play, Award, Heart, Filter, ChevronRight, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const categories = [
    { id: "all", label: "అన్నీ (All)", icon: <Filter size={16} /> },
    { id: "hospital", label: "ఆసుపత్రి (Hospital)", icon: <Camera size={16} /> },
    { id: "treatment", label: "చికిత్స (Treatments)", icon: <Heart size={16} /> },
    { id: "awards", label: "అవార్డులు (Awards)", icon: <Award size={16} /> },
    { id: "events", label: "కార్యక్రమాలు (Events)", icon: <Play size={16} /> },
];

const galleryItems = [
    { id: 1, category: "hospital", img: "/images/bg-home.jpg", title: "Chennai T.Nagar Branch", desc: "Main corporate office and hospital" },
    { id: 2, category: "treatment", img: "/images/arthritis.png", title: "Janu Basti Therapy", desc: "Specialized knee joint treatment" },
    { id: 3, category: "awards", img: "/images/hero2.jpg", title: "Best Ayurveda Hospital", desc: "National Quality Award 2023" },
    { id: 4, category: "hospital", img: "/images/why-choose1.png", title: "Modern Treatment Rooms", desc: "Equipped with traditional authentic tools" },
    { id: 5, category: "events", img: "/images/hero3.jpg", title: "Free Medical Camp", desc: "Serving rural communities in Telangana" },
    { id: 6, category: "treatment", img: "/images/astma.png", title: "Herbal Formulation", desc: "In-house lab for pure medicine preparation" },
    { id: 7, category: "hospital", img: "/images/aboutbg.jpg", title: "Waiting Lounge", desc: "Designed for patient comfort and peace" },
    { id: 8, category: "awards", img: "/images/about-img.webp", title: "Excellence in Siddha", desc: "Recognized by Health Ministry" },
];

export default function GalleryPage() {
    const [activeCategory, setActiveCategory] = useState("all");

    const filteredItems = activeCategory === "all" 
        ? galleryItems 
        : galleryItems.filter(item => item.category === activeCategory);

    return (
        <main className="min-h-screen bg-white text-black font-sans">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-primary-950 text-white py-32 relative overflow-hidden">
                <div className="absolute inset-0 opacity-15">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary-900 via-transparent to-primary-800"></div>
                    <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                </div>
                
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <h1 className="text-5xl md:text-7xl font-black mb-8 italic">దృశ్య <span className="text-primary-500 not-italic">మాలిన్య</span></h1>
                        <p className="text-xl text-primary-200 font-medium uppercase tracking-[0.3em] mb-12">(Visual Gallery)</p>
                        <p className="text-xl text-primary-100/80 max-w-2xl mx-auto leading-relaxed">
                            Take a visual journey through our hospitals, treatments, and the milestones that define our legacy.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-4 mb-20">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-widest transition-all flex items-center gap-3 border ${
                                    activeCategory === cat.id 
                                    ? "bg-primary-600 text-white shadow-2xl shadow-primary-600/30 border-primary-600 scale-105" 
                                    : "bg-white text-gray-400 hover:text-primary-600 hover:border-primary-100 border-transparent shadow-sm"
                                }`}
                            >
                                {cat.icon} {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Masonry-style Grid */}
                    <motion.div 
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredItems.map((item) => (
                                <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.4 }}
                                    className="group relative h-[450px] rounded-[3.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all cursor-pointer border border-white"
                                >
                                    <div className="absolute inset-0 bg-primary-950/20 group-hover:bg-primary-950/60 transition-all duration-700 z-10"></div>
                                    <img 
                                        src={item.img} 
                                        alt={item.title} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    
                                    {/* Content Overlay */}
                                    <div className="absolute inset-0 z-20 flex flex-col justify-end p-10 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-10 group-hover:translate-y-0">
                                        <div className="text-[10px] bg-primary-600 text-white px-4 py-1.5 rounded-full font-black uppercase tracking-widest w-fit mb-4">
                                            {item.category}
                                        </div>
                                        <h3 className="text-2xl font-black text-white mb-2">{item.title}</h3>
                                        <p className="text-primary-100 text-sm leading-relaxed mb-6 italic">{item.desc}</p>
                                        <div className="flex items-center gap-2 text-white font-black text-[10px] uppercase tracking-widest border-t border-white/20 pt-6">
                                            View Full Screen <Maximize2 size={14} className="text-primary-400" />
                                        </div>
                                    </div>
                                    
                                    {/* Corner Icon */}
                                    <div className="absolute top-10 right-10 z-20 w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                                        <Camera size={20} />
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {/* Load More Placeholder */}
                    <div className="mt-24 text-center">
                        <button className="bg-white text-primary-950 border-2 border-primary-950/10 px-16 py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-primary-950 hover:text-white hover:border-primary-950 transition-all shadow-xl hover:-translate-y-2 flex items-center justify-center gap-4 mx-auto group">
                            మరిన్ని ఫోటోలు చూడండి <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Video Preview Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="bg-primary-950 rounded-[5rem] p-12 lg:p-24 relative overflow-hidden">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(204,34,32,0.2),transparent_50%)]"></div>
                        <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
                            <div className="lg:w-1/2">
                                <h2 className="text-4xl md:text-7xl font-black text-white mb-8 leading-tight italic">వీడియో <br /><span className="text-primary-500 not-italic">సమాహారం</span></h2>
                                <p className="text-xl text-primary-200 mb-12 font-medium">Watch our expert talks, patient success stories, and health tips on our official YouTube channel.</p>
                                <a 
                                    href="https://youtube.com/@rjrherbal" 
                                    target="_blank"
                                    className="bg-primary-600 text-white px-10 py-5 rounded-full font-black text-xs uppercase tracking-widest hover:bg-primary-500 transition-all shadow-2xl flex items-center justify-center gap-3 w-fit"
                                >
                                    <Play fill="white" size={20} /> Official Channel
                                </a>
                            </div>
                            <div className="lg:w-1/2 relative group">
                                <div className="aspect-video bg-white/10 backdrop-blur-3xl rounded-[3rem] border border-white/10 p-4 transition-all group-hover:scale-105 duration-700 shadow-2xl">
                                    <div className="w-full h-full rounded-[2.5rem] bg-black/40 flex items-center justify-center relative overflow-hidden">
                                        <img src="/images/hero2.jpg" alt="Video Placeholder" className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale" />
                                        <div className="w-24 h-24 bg-white text-primary-950 rounded-full flex items-center justify-center shadow-3xl relative z-10 group-hover:scale-110 transition-transform">
                                            <Play fill="currentColor" size={32} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
