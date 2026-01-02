"use client";

import Image from "next/image";
import { useState } from "react";
import { FiPhone, FiCheckCircle, FiClock, FiShield, FiFileText, FiMousePointer } from "react-icons/fi";

const HERO_IMAGES = [
    "/images/technician-1.png",
    "/images/technician-2.png",
    "/images/technician-3.png",
];

export default function Hero() {
    const [activeIndex, setActiveIndex] = useState(0);

    const scrollToEstimate = (e: React.MouseEvent) => {
        e.preventDefault();
        const element = document.getElementById("estimate");
        element?.scrollIntoView({ behavior: "smooth" });
    };

    const nextImage = () => {
        setActiveIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    };

    const getImageStyles = (index: number) => {
        // Calculate position relative to active index
        const position = (index - activeIndex + HERO_IMAGES.length) % HERO_IMAGES.length;

        // Base styles
        const baseStyles = "absolute top-0 right-0 w-full h-full transition-all duration-500 ease-in-out rounded-2xl overflow-hidden shadow-2xl cursor-pointer";

        if (position === 0) {
            // Front image
            return `${baseStyles} z-30 transform scale-100 translate-x-0 translate-y-0 opacity-100`;
        } else if (position === 1) {
            // Second image (behind) - Made more visible and offset more
            return `${baseStyles} z-20 transform scale-[0.95] translate-x-12 -translate-y-6 opacity-90 hover:opacity-100 hover:scale-[0.97]`;
        } else {
            // Third image (back) - Made more visible and offset more
            return `${baseStyles} z-10 transform scale-[0.90] translate-x-24 -translate-y-12 opacity-80 hover:opacity-100 hover:scale-[0.92]`;
        }
    };

    return (
        <section className="relative bg-gradient-to-br from-primary-50 via-white to-blue-50 pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="relative z-10">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-900 leading-tight mb-6">
                            Houston Water Damage Restoration Services
                        </h1>
                        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                            When disaster strikes, our expert Houston water damage restoration team provides 24/7 emergency cleanup, repair, and remediation to restore your property quickly and safely.
                        </p>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                            {[
                                { icon: FiClock, label: "24/7 Response", color: "text-accent-600", bg: "bg-accent-50" },
                                { icon: FiShield, label: "Licensed & Insured", color: "text-primary-600", bg: "bg-primary-50" },
                                { icon: FiCheckCircle, label: "Fast Arrival", color: "text-green-600", bg: "bg-green-50" },
                                { icon: FiFileText, label: "Insurance Help", color: "text-blue-600", bg: "bg-blue-50" },
                            ].map((badge, idx) => (
                                <div key={idx} className="group flex flex-col items-center text-center p-4 bg-white/60 backdrop-blur-md rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-white/60 hover:bg-white/80">
                                    <div className={`p-3 ${badge.bg} rounded-full mb-3 group-hover:scale-110 transition-transform duration-300`}>
                                        <badge.icon className={`${badge.color} text-2xl`} />
                                    </div>
                                    <span className="text-sm font-bold text-gray-900 leading-tight">{badge.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <a
                                href="tel:7135550199"
                                className="inline-flex items-center justify-center bg-accent-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-accent-700 transition-all shadow-lg hover:shadow-accent-600/30 shadow-accent-600/20 transform hover:-translate-y-1 focus:ring-4 focus:ring-accent-600/30"
                            >
                                <FiPhone className="mr-2" />
                                Call (713) 555-0199
                            </a>
                            <button
                                onClick={scrollToEstimate}
                                className="inline-flex items-center justify-center bg-primary-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-600/30 shadow-primary-600/20 transform hover:-translate-y-1 focus:ring-4 focus:ring-primary-600/30"
                            >
                                Get Free Estimate
                            </button>
                        </div>

                        {/* Trust Row */}
                        <div className="flex items-center text-gray-600 text-sm sm:text-base">
                            <FiCheckCircle className="text-green-600 mr-2 flex-shrink-0" />
                            <span className="font-medium">Serving Houston, TX • Residential & Commercial</span>
                        </div>
                    </div>

                    {/* Right Image Stack */}
                    <div className="relative h-[400px] sm:h-[500px] w-full perspective-1000 group/stack" onClick={nextImage}>
                        {/* Decorative Cursor Text/Icon */}
                        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-40 opacity-0 group-hover/stack:opacity-100 transition-opacity duration-300 pointer-events-none bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg text-primary-900 font-bold flex items-center gap-2">
                            <FiMousePointer className="animate-bounce" /> Click to View Next
                        </div>

                        {HERO_IMAGES.map((src, index) => (
                            <div
                                key={index}
                                className={getImageStyles(index)}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-blue-600/10 z-10"></div>
                                <Image
                                    src={src}
                                    alt={`Houston restoration technician ${index + 1}`}
                                    fill
                                    className="object-cover"
                                    priority={index <= 1} // Prioritize first two images
                                    quality={90}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
