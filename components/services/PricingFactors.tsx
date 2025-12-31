"use client";

import { FiDollarSign, FiHome, FiClock, FiDroplet, FiAlertTriangle } from "react-icons/fi";

interface PricingFactorsProps {
    serviceType: string;
    factors: string[];
}

export default function PricingFactors({ serviceType, factors }: PricingFactorsProps) {
    const scrollToEstimate = () => {
        const element = document.getElementById("estimate");
        element?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-6 text-center">
                    {serviceType} Pricing
                </h2>

                <p className="text-lg text-gray-700 mb-8 text-center">
                    Every situation is unique. We provide transparent, fair pricing based on the specific needs of your property.
                </p>

                <div className="bg-primary-50 border-l-4 border-primary-600 p-6 rounded-lg mb-8">
                    <h3 className="text-xl font-bold text-primary-900 mb-4 flex items-center">
                        <FiDollarSign className="mr-2" />
                        Factors That Affect Cost:
                    </h3>
                    <ul className="space-y-3">
                        {factors.map((factor, index) => (
                            <li key={index} className="flex items-start">
                                <span className="text-primary-600 mr-3">•</span>
                                <span className="text-gray-700">{factor}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="text-center bg-gradient-to-r from-primary-50 to-blue-50 p-8 rounded-xl border border-primary-100">
                    <h3 className="text-2xl font-bold text-primary-900 mb-3">
                        Get an Accurate Estimate
                    </h3>
                    <p className="text-gray-700 mb-6">
                        Contact us for a free, no-obligation estimate tailored to your specific situation.
                    </p>
                    <button
                        onClick={scrollToEstimate}
                        className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-md"
                    >
                        Request Free Estimate
                    </button>
                </div>
            </div>
        </section>
    );
}
