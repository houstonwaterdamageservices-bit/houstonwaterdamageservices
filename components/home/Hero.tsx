"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { FiPhone, FiCheckCircle, FiChevronRight } from "react-icons/fi";

const HERO_IMAGES = [
    "/images/hero-1.png",
    "/images/hero-2.png",
    "/images/hero-3.png",
];

export default function Hero() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Auto-slide effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const scrollToEstimate = (e: React.MouseEvent) => {
        e.preventDefault();
        const element = document.getElementById("estimate");
        element?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#0B1120]">
            {/* Background Image Slider */}
            <div className="absolute inset-0 w-full h-full z-0">
                {HERO_IMAGES.map((src, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? "opacity-100" : "opacity-0"
                            }`}
                    >
                        <Image
                            src={src}
                            alt={`Houston Water Damage Restoration - Slide ${index + 1}`}
                            fill
                            className="object-cover"
                            priority={index === 0}
                            quality={90}
                        />
                        {/* Dark Gradient Overlay for Readability */}
                        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
                    </div>
                ))}
            </div>

            {/* Centered Content */}
            <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center pt-28 sm:pt-0">



                {/* Main Heading */}
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight tracking-tight animate-fade-in-up">
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 pb-2">Houston Water Damage</span>
                    <span className="block text-white">Restoration Services</span>
                </h1>

                {/* Subheading */}
                <p className="text-base text-gray-200 mb-10 max-w-4xl mx-auto leading-relaxed font-light animate-fade-in-up delay-100">
                    Arriving in 60 Minutes. 24/7 Emergency Water Extraction & Mold Prevention.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-5 animate-fade-in-up delay-200 w-full sm:w-auto">
                    <a
                        href="tel:13053998248"
                        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50 shadow-lg shadow-blue-600/30 overflow-hidden"
                    >
                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></span>
                        <FiPhone className="mr-3 text-xl" />
                        <span>Call Now: +1 (305) 399-8248</span>
                    </a>

                    <button
                        onClick={scrollToEstimate}
                        className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-300 bg-white/10 border border-white/30 rounded-full backdrop-blur-md hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/30 shadow-lg"
                    >
                        <span>Get Immediate Help</span>
                        <FiChevronRight className="ml-2 text-xl" />
                    </button>
                </div>

                {/* Trust Indicators */}
                <div className="mt-12 flex flex-wrap justify-center gap-6 sm:gap-10 text-gray-300 text-sm sm:text-base font-medium animate-fade-in-up delay-300">
                    <div className="flex items-center gap-2">
                        <FiCheckCircle className="text-green-400 text-lg" />
                        <span>24/7 Emergency Response</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FiCheckCircle className="text-blue-400 text-lg" />
                        <span>Licensed & Insured</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FiCheckCircle className="text-cyan-400 text-lg" />
                        <span>Fast Arrival Guarantee</span>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-white rounded-full animate-scroll-down"></div>
                </div>
            </div>

            <style jsx>{`
                @keyframes shimmer {
                    100% {
                        transform: translateX(100%);
                    }
                }
                .animate-shimmer {
                    animation: shimmer 1.5s infinite;
                }
                .delay-100 {
                    animation-delay: 100ms;
                }
                .delay-200 {
                    animation-delay: 200ms;
                }
                .delay-300 {
                    animation-delay: 300ms;
                }
                @keyframes scroll-down {
                    0% { transform: translateY(0); opacity: 1; }
                    100% { transform: translateY(6px); opacity: 0; }
                }
                .animate-scroll-down {
                    animation: scroll-down 1.5s infinite;
                }
                /* Simple Fade In Animations */
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.8s ease-out forwards;
                    opacity: 0; /* Start hidden */
                }
                @keyframes fadeInDown {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-down {
                    animation: fadeInDown 0.8s ease-out forwards;
                    opacity: 0;
                }
            `}</style>
        </section>
    );
}
