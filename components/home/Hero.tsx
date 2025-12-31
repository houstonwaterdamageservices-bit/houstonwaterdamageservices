"use client";

import Image from "next/image";
import { FiPhone, FiCheckCircle, FiClock, FiShield, FiFileText } from "react-icons/fi";

export default function Hero() {
    const scrollToEstimate = (e: React.MouseEvent) => {
        e.preventDefault();
        const element = document.getElementById("estimate");
        element?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="relative bg-gradient-to-br from-primary-50 via-white to-blue-50 pt-32 pb-16 sm:pt-36 sm:pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-900 leading-tight mb-6">
                            Houston Water Damage Services You Can Trust
                        </h1>
                        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                            When disaster strikes, our expert Houston water damage services team responds fast with professional equipment and proven techniques to restore your property quickly and safely.
                        </p>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                            <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                                <FiClock className="text-accent-600 text-3xl mb-2" />
                                <span className="text-sm font-semibold text-gray-800">24/7 Emergency Response</span>
                            </div>
                            <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                                <FiShield className="text-primary-600 text-3xl mb-2" />
                                <span className="text-sm font-semibold text-gray-800">Licensed & Insured</span>
                            </div>
                            <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                                <FiCheckCircle className="text-green-600 text-3xl mb-2" />
                                <span className="text-sm font-semibold text-gray-800">Fast Arrival</span>
                            </div>
                            <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                                <FiFileText className="text-blue-600 text-3xl mb-2" />
                                <span className="text-sm font-semibold text-gray-800">Insurance Claim Help</span>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <a
                                href="tel:7135550199"
                                className="inline-flex items-center justify-center bg-accent-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                <FiPhone className="mr-2" />
                                Call 24/7
                            </a>
                            <button
                                onClick={scrollToEstimate}
                                className="inline-flex items-center justify-center bg-primary-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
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

                    {/* Right Image */}
                    <div className="relative h-[400px] sm:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-blue-600/20 z-10"></div>
                        <Image
                            src="/images/houston-water-damage-services-hero.webp"
                            alt="Houston water damage cleanup and drying service"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
