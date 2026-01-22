"use client";

import { FiClock, FiTool, FiFileText, FiUsers, FiHome, FiMessageSquare, FiArrowRight } from "react-icons/fi";
import Image from "next/image";

export default function WhyChooseUs() {
    const benefits = [
        {
            icon: FiClock,
            title: "24/7 Emergency Response",
            description: "We are on standby 24/7 and guarantee a 60-minute arrival time to stop leaks and extract water immediately.",
            glow: "shadow-blue-500/20",
            iconColor: "text-blue-400"
        },
        {
            icon: FiTool,
            title: "Industrial-Grade Equipment",
            description: "We use thermal imaging cameras and industrial-grade dehumidifiers to detect hidden moisture and prevent mold.",
            glow: "shadow-cyan-500/20",
            iconColor: "text-cyan-400"
        },
        {
            icon: FiFileText,
            title: "Insurance Claim Assistance",
            description: "We document all damage with photos and moisture logs, working directly with your insurance to speed up your claim.",
            glow: "shadow-indigo-500/20",
            iconColor: "text-indigo-400"
        },
        {
            icon: FiUsers,
            title: "IICRC-Certified Experts",
            description: "Our technicians are IICRC-certified, background-checked, and fully licensed to handle complex restoration projects.",
            glow: "shadow-emerald-500/20",
            iconColor: "text-emerald-400"
        },
        {
            icon: FiHome,
            title: "Residential & Commercial",
            description: "We provide dedicated Residential Water Damage Restoration and full-scale Commercial Water Damage Restoration services.",
            glow: "shadow-purple-500/20",
            iconColor: "text-purple-400"
        },
        {
            icon: FiMessageSquare,
            title: "Real-Time Updates",
            description: "Regular updates throughout the restoration process so you're never left wondering.",
            glow: "shadow-orange-500/20",
            iconColor: "text-orange-400"
        },
    ];

    return (
        <section className="py-24 sm:py-32 bg-[#0B1120] relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header (Static Text, Inverted Colors for Dark Mode) */}
                <div className="text-center mb-20">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                        Why Choose Us for Houston Water Damage Restoration?
                    </h2>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        When comparing Houston water damage companies, our 60-minute response time, IICRC-certification, and insurance expertise set us apart.
                    </p>
                </div>

                {/* THE DARK GLASS GRID (Creative "No Cards") */}
                <div className="relative rounded-[3rem] overflow-hidden border border-white/5 bg-white/[0.02]">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y divide-white/5 md:divide-y-0 relative">

                        {/* Seamless Dividers */}
                        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-white/5 lg:hidden"></div>
                        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-white/5"></div>
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/5 lg:hidden"></div>
                        <div className="hidden lg:block absolute left-1/3 top-0 bottom-0 w-px bg-white/5"></div>
                        <div className="hidden lg:block absolute right-1/3 top-0 bottom-0 w-px bg-white/5"></div>

                        {benefits.map((benefit, index) => (
                            <div
                                key={index}
                                className="group relative p-10 lg:p-14 hover:bg-white/[0.03] transition-colors duration-500"
                            >
                                <div className="flex flex-col items-start h-full relative z-10">
                                    {/* Glowing Icon */}
                                    <div className={`mb-8 p-4 rounded-2xl bg-white/[0.03] border border-white/5 group-hover:border-white/10 transition-all duration-300 group-hover:scale-110 shadow-lg ${benefit.glow}`}>
                                        <benefit.icon className={`text-3xl ${benefit.iconColor} drop-shadow-md`} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary-200 transition-colors">
                                        {benefit.title}
                                    </h3>

                                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                        {benefit.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


            </div>
        </section>
    );
}
