"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Stats() {
    const stats = [
        { value: "150+", label: "సంవత్సరాల వారసత్వం", subLabel: "Years of Legacy" },
        { value: "100+", label: "ఆసుపత్రి శాఖలు", subLabel: "Hospital Branches" },
        { value: "60L+", label: "నయం చేసిన రోగులు", subLabel: "Cured Patients" },
        { value: "50+", label: "చికిత్సలు", subLabel: "Treatments" },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
    };

    return (
        <section className="py-20 bg-white border-b border-gray-100">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-4"
            >
                {stats.map((stat, index) => {
                    const content = (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="p-10 rounded-[3rem] bg-primary-50/50 hover:bg-primary-50 transition-all duration-500 group border border-primary-100/30 shadow-sm h-full flex flex-col justify-center"
                        >
                            <h3 className="text-4xl md:text-6xl font-black text-primary-950 mb-2 group-hover:scale-110 transition-transform duration-500">{stat.value}</h3>
                            <p className="text-primary-700 font-black text-lg mb-1">{stat.label}</p>
                            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{stat.subLabel}</p>
                        </motion.div>
                    );

                    if (stat.subLabel === "Hospital Branches") {
                        return <Link key={index} href="/branches" className="block">{content}</Link>;
                    }
                    if (stat.subLabel === "Treatments") {
                        return <Link key={index} href="/treatments" className="block">{content}</Link>;
                    }
                    return content;
                })}
            </motion.div>
        </section>
    );
}
