"use client";

import { useEffect, useRef, useState } from "react";
import { FiDroplet, FiWind, FiTool, FiShield, FiArrowRight } from "react-icons/fi";

export default function QuickIntro() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const features = [
        {
            icon: FiDroplet,
            title: "Emergency Water Removal",
            desc: "Rapid extraction to prevent secondary damage.",
        },
        {
            icon: FiWind,
            title: "Structural Drying",
            desc: "Industrial dehumidifiers for thorough drying.",
        },
        {
            icon: FiTool,
            title: "Rebuild Coordination",
            desc: "Full restoration from drywall to flooring.",
        },
        {
            icon: FiShield,
            title: "Mold Prevention",
            desc: "Antimicrobial treatments and sanitation.",
        },
    ];

    return (
        <section ref={sectionRef} className="bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-12 min-h-[600px]">
                    {/* Left Side: Content (White Background) */}
                    <div className={`lg:col-span-7 px-6 py-16 sm:px-12 sm:py-20 lg:py-24 flex flex-col justify-center transition-all duration-1000 transform ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}>
                        <div className="max-w-2xl">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-900 mb-8 leading-tight">
                                24/7 Emergency Water Removal & Restoration in Houston
                            </h2>
                            <div className="prose prose-lg text-gray-600 leading-relaxed mb-8">
                                <p className="mb-6">
                                    Water damage can happen at any time—from burst pipes and flooding to storm damage and sewage backups. Our Houston water damage cleanup experts are available 24/7 to respond immediately, minimize damage, and begin the restoration process right away.
                                </p>
                                <p className="mb-6">
                                    With years of experience serving Houston homeowners and businesses, we provide comprehensive Houston water damage repair services using advanced moisture detection equipment, industrial-grade dehumidifiers, and proven drying techniques to restore your property to pre-loss condition.
                                </p>
                                <p>
                                    From initial water extraction to final repairs, our certified technicians handle every step of the restoration process with professionalism, transparency, and care for your property.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Features (Navy Background) */}
                    <div className={`lg:col-span-5 bg-primary-900 text-white p-8 sm:p-12 flex flex-col justify-center relative transition-all duration-1000 delay-300 transform ${isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}>
                        {/* Decorative Background Pattern */}
                        <div className="absolute inset-0 opacity-10 pointer-events-none">
                            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border-2 border-white/20"></div>
                            <div className="absolute -right-10 -top-10 w-60 h-60 rounded-full border-2 border-white/20"></div>
                        </div>

                        <div className="relative z-10 space-y-2">
                            <h3 className="text-xl font-semibold text-primary-200 uppercase tracking-widest mb-8 border-b border-primary-800 pb-4">Our Key Services</h3>
                            {features.map((feature, idx) => (
                                <div
                                    key={idx}
                                    className="group p-6 rounded-xl transition-all duration-300 hover:bg-white/10 border border-transparent hover:border-white/10 cursor-default"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-white/10 rounded-lg group-hover:bg-accent-500 transition-colors duration-300">
                                            <feature.icon className="text-2xl text-accent-300 group-hover:text-white" />
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold mb-1 group-hover:text-accent-300 transition-colors duration-300 flex items-center gap-2">
                                                {feature.title}
                                                <FiArrowRight className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-accent-300" />
                                            </h4>
                                            <p className="text-primary-200 text-sm group-hover:text-white/90 transition-colors duration-300">
                                                {feature.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
