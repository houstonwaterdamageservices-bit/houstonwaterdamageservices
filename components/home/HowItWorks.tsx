import { FiPhone, FiSearch, FiDroplet, FiCheckCircle } from "react-icons/fi";

export default function HowItWorks() {
    const steps = [
        {
            number: "1",
            icon: <FiPhone className="text-5xl text-primary-600" />,
            title: "Call & Dispatch",
            description: "Contact us for emergency restoration Houston services and we'll dispatch a certified technician to your location immediately—typically within 60 minutes.",
        },
        {
            number: "2",
            icon: <FiSearch className="text-5xl text-primary-600" />,
            title: "Inspection & Moisture Mapping",
            description: "Our team conducts a thorough inspection using advanced moisture detection equipment to identify all affected areas and create a detailed restoration plan.",
        },
        {
            number: "3",
            icon: <FiDroplet className="text-5xl text-primary-600" />,
            title: "Water Removal & Drying",
            description: "We extract standing water and begin the Houston water damage recovery process with industrial dehumidifiers and air movers to prevent secondary damage.",
        },
        {
            number: "4",
            icon: <FiCheckCircle className="text-5xl text-primary-600" />,
            title: "Repair & Final Walk-Through",
            description: "After complete drying, we repair and restore damaged materials, then conduct a final inspection to ensure your property is fully restored.",
        },
    ];

    return (
        <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-4">
                        How Our Houston Water Damage Process Works
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Our proven 4-step process ensures fast, thorough restoration with minimal disruption to your life.
                    </p>
                </div>

                {/* Process Steps - Cleaner Design */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {steps.map((step, index) => (
                        <div key={index} className="relative group">
                            {/* Card */}
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-full hover:shadow-lg transition-all duration-300 hover:border-primary-300">
                                {/* Number Badge */}
                                <div className="absolute -top-3 -left-3 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-md">
                                    {step.number}
                                </div>

                                {/* Icon */}
                                <div className="mb-4 mt-2">{step.icon}</div>

                                {/* Title */}
                                <h3 className="text-lg font-bold text-primary-900 mb-3">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {step.description}
                                </p>

                                {/* Arrow connector - only show on desktop between cards */}
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-12 -right-3 text-primary-300">
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* What to Do First Checklist */}
                <div className="bg-primary-50 border-l-4 border-primary-600 p-8 rounded-lg">
                    <h3 className="text-2xl font-bold text-primary-900 mb-4">
                        What to Do First When You Discover Water Damage
                    </h3>
                    <ul className="space-y-3">
                        <li className="flex items-start">
                            <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">
                                <strong>Turn off the water source</strong> if possible to prevent additional flooding
                            </span>
                        </li>
                        <li className="flex items-start">
                            <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">
                                <strong>Ensure safety first</strong> — avoid electrical hazards and contaminated water
                            </span>
                        </li>
                        <li className="flex items-start">
                            <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">
                                <strong>Take photos and videos</strong> for insurance documentation
                            </span>
                        </li>
                        <li className="flex items-start">
                            <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                            <span className="text-gray-700">
                                <strong>Call us immediately</strong> at (713) 555-0199 for 24/7 emergency response
                            </span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}
