"use client";

import { motion } from "framer-motion";
import {
    Activity,
    Stethoscope,
    Wind,
    Bone,
    Baby,
    Settings,
    ShieldCheck,
    Heart,
    Brain,
    UserPlus,
    Flame,
    Droplets
} from "lucide-react";

const specialties = [
    { title: "గ్యాస్ట్రోఎంటరాలజీ", en: "Gastroenterology", icon: <Flame className="w-8 h-8" />, color: "bg-primary-50 text-primary-600" },
    { title: "ఆర్తోపెడిక్స్", en: "Orthopedics", icon: <Bone className="w-8 h-8" />, color: "bg-secondary-50 text-secondary-600" },
    { title: "డెర్మటాలజీ", en: "Dermatology", icon: <UserPlus className="w-8 h-8" />, color: "bg-primary-50 text-primary-600" },
    { title: "ప్రసూతి శాస్త్రం", en: "Obstetrics", icon: <Baby className="w-8 h-8" />, color: "bg-secondary-50 text-secondary-600" },
    { title: "యూరాలజీ", en: "Urology", icon: <Droplets className="w-8 h-8" />, color: "bg-primary-50 text-primary-600" },
    { title: "పిడియాట్రిక్స్", en: "Pediatrics", icon: <Activity className="w-8 h-8" />, color: "bg-secondary-50 text-secondary-600" },
    { title: "మెడికల్ ఆస్ట్రాలజీ", en: "Medical Astrology", icon: <Brain className="w-8 h-8" />, color: "bg-primary-50 text-primary-600" },
    { title: "ఆయుర్వేద సర్జరీ", en: "Ayurvedic Surgery", icon: <Stethoscope className="w-8 h-8" />, color: "bg-secondary-50 text-secondary-600" },
    { title: "ఆటో ఇమ్యూన్ డిజార్డర్స్", en: "Autoimmune Disorders", icon: <ShieldCheck className="w-8 h-8" />, color: "bg-primary-50 text-primary-600" },
    { title: "లైఫ్ స్టైల్ డిజార్డర్స్", en: "Lifestyle Disorders", icon: <Settings className="w-8 h-8" />, color: "bg-secondary-50 text-secondary-600" },
    { title: "ఎండోక్రినాలజీ", en: "Endocrinology", icon: <Wind className="w-8 h-8" />, color: "bg-primary-50 text-primary-600" },
    { title: "గైనకాలజీ", en: "Gynaecology", icon: <Heart className="w-8 h-8" />, color: "bg-secondary-50 text-secondary-600" },
];

export default function Specialties() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 font-sans">మా ప్రత్యేక చికిత్సలు</h2>
                    <div className="w-24 h-1.5 bg-primary-600 mx-auto mb-6"></div>
                    <p className="text-lg text-gray-500 font-bold uppercase tracking-[0.2em] font-sans">(Our Medical Specialties)</p>
                </motion.div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {specialties.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            className="group p-8 rounded-3xl border border-gray-100 bg-white hover:border-primary-100 hover:shadow-2xl hover:shadow-primary-100/10 transition-all duration-500 text-center"
                        >
                            <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform`}>
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2 font-sans">{item.title}</h3>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest font-sans">{item.en}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
