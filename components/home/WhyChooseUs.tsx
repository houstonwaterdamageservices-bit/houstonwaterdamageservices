"use client";

import { FiClock, FiTool, FiFileText, FiUsers, FiHome, FiMessageSquare, FiArrowRight } from "react-icons/fi";
import Image from "next/image";

export default function WhyChooseUs() {
    const benefits = [
        {
            icon: FiClock,
            title: "24/7 Rapid Response",
            description: "We're available around the clock for emergency water damage situations with fast dispatch times.",
            glow: "shadow-blue-500/20",
            iconColor: "text-blue-400"
        },
        {
            icon: FiTool,
            title: "Professional Equipment",
            description: "Industrial-grade water extractors, dehumidifiers, and moisture detection technology.",
            glow: "shadow-cyan-500/20",
            iconColor: "text-cyan-400"
        },
        {
            icon: FiFileText,
            title: "Clear Documentation",
            description: "Detailed reports, photos, and moisture readings for insurance claims and your records.",
            glow: "shadow-indigo-500/20",
            iconColor: "text-indigo-400"
        },
        {
            icon: FiUsers,
            title: "Respectful Technicians",
            description: "Our Houston water damage contractors are certified, background-checked, and courteous professionals.",
            glow: "shadow-emerald-500/20",
            iconColor: "text-emerald-400"
        },
        {
            icon: FiHome,
            title: "Residential + Commercial",
            description: "We serve both homeowners and businesses throughout the Houston area.",
            glow: "shadow-purple-500/20",
            iconColor: "text-purple-400"
        },
        {
            icon: FiMessageSquare,
            title: "Transparent Communication",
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
                        Why Choose Us for Water Damage Restoration?
                    </h2>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        When comparing Houston water damage companies, our commitment to quality, speed, and customer care sets us apart.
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
