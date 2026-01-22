"use client";

import { FiPhone, FiSearch, FiDroplet, FiCheckCircle } from "react-icons/fi";

export default function HowItWorks() {
    const steps = [
        {
            number: "1",
            icon: FiPhone,
            title: "Call & Dispatch",
            description: "Contact us 24/7. We dispatch a certified technician to your location within 60 minutes.",
        },
        {
            number: "2",
            icon: FiSearch,
            title: "Free Inspection & Assessment",
            description: "We use thermal imaging and advanced moisture detection to map hidden water and provide a free estimate.",
        },
        {
            number: "3",
            icon: FiDroplet,
            title: "Water Extraction & Drying",
            description: "Rapid removal of standing water followed by industrial-grade dehumidification to prevent mold growth.",
        },
        {
            number: "4",
            icon: FiCheckCircle,
            title: "Repairs & Reconstruction",
            description: "From drywall replacement to flooring, we return your property to its pre-loss condition and handle your insurance.",
        },
    ];

    return (
        <section className="py-20 sm:py-24 bg-white relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-primary-50 rounded-full blur-3xl opacity-60"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-50 rounded-full blur-3xl opacity-60"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Water Damage Restoration Process
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        A seamless, transparent 4-step process designed to get your life back to normal as quickly as possible.
                    </p>
                </div>

                {/* Timeline Process */}
                <div className="relative mb-24">
                    {/* Desktop Connector Line */}
                    <div className="hidden lg:block absolute top-[60px] left-0 w-full h-[2px] border-t-2 border-dashed border-gray-200 z-0"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
                        {steps.map((step, index) => (
                            <div key={index} className="relative z-10 group">
                                {/* Mobile Vertical Connector (Only between items) */}
                                {index !== steps.length - 1 && (
                                    <div className="lg:hidden absolute left-[60px] top-[100px] bottom-[-48px] w-[2px] border-l-2 border-dashed border-gray-200"></div>
                                )}

                                <div className="flex flex-row lg:flex-col items-center lg:text-center gap-6 lg:gap-8">
                                    {/* Icon Container */}
                                    <div className="relative flex-shrink-0">
                                        {/* Outer Ring Pulse */}
                                        <div className="absolute inset-0 bg-primary-100 rounded-full animate-ping opacity-20 group-hover:opacity-40"></div>

                                        {/* Main Circle */}
                                        <div className="relative w-24 h-24 lg:w-32 lg:h-32 bg-white rounded-full border-4 border-primary-50 shadow-lg group-hover:border-accent-200 group-hover:shadow-xl transition-all duration-300 flex items-center justify-center">
                                            <step.icon className="text-3xl lg:text-4xl text-primary-600 group-hover:text-accent-500 transition-colors duration-300" />

                                            {/* Number Badge */}
                                            <div className="absolute -top-2 -right-2 lg:top-0 lg:right-0 w-8 h-8 lg:w-10 lg:h-10 bg-primary-900 text-white rounded-full flex items-center justify-center font-bold text-sm lg:text-base border-2 border-white">
                                                {step.number}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1">
                                        <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors duration-300">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed text-base lg:text-sm xl:text-base">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>


            </div>
        </section>
    );
}
