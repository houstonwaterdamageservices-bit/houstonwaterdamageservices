"use client";

import { FiPhone } from "react-icons/fi";

interface ServiceHeroProps {
    h1: string;
    subheading: string;
    backgroundImage?: string;
}

export default function ServiceHero({ h1, subheading, backgroundImage }: ServiceHeroProps) {
    const scrollToEstimate = (e: React.MouseEvent) => {
        e.preventDefault();
        const element = document.getElementById("estimate");
        element?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="relative bg-gradient-to-br from-primary-50 via-white to-blue-50 pt-32 pb-16 sm:pt-36 sm:pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-900 leading-tight mb-6">
                        {h1}
                    </h1>
                    <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                        {subheading}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="tel:13053998248"
                            className="inline-flex items-center justify-center bg-accent-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                            <FiPhone className="mr-2" />
                            +1 (305) 399-8248
                        </a>
                        <button
                            onClick={scrollToEstimate}
                            className="inline-flex items-center justify-center bg-primary-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                            Get Free Estimate
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
