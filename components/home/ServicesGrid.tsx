import Link from "next/link";
import { FiClock, FiDroplet, FiZap, FiAlertTriangle, FiTrash2, FiCloud } from "react-icons/fi";

export default function ServicesGrid() {
    const services = [
        {
            icon: <FiClock className="text-4xl text-accent-600" />,
            title: "Emergency Restoration (24/7)",
            description: "Immediate response for urgent water damage emergencies any time, day or night.",
            link: "/emergency-restoration-houston",
        },
        {
            icon: <FiDroplet className="text-4xl text-primary-600" />,
            title: "Water Damage Restoration",
            description: "Complete Houston water damage remediation from extraction to full restoration.",
            link: "/water-damage-restoration-houston-tx",
        },
        {
            icon: <FiZap className="text-4xl text-orange-600" />,
            title: "Fire & Water Damage Restoration",
            description: "Expert fire damage restoration Houston services for smoke, soot, and water damage.",
            link: "/fire-damage-restoration-houston",
        },
        {
            icon: <FiAlertTriangle className="text-4xl text-green-600" />,
            title: "Mold Removal",
            description: "Professional mold removal Houston services with thorough inspection and remediation.",
            link: "/mold-removal-houston",
        },
        {
            icon: <FiTrash2 className="text-4xl text-red-600" />,
            title: "Sewage Cleanup",
            description: "Safe sewage cleanup Houston with proper sanitation and biohazard handling.",
            link: "/sewage-cleanup-houston",
        },
        {
            icon: <FiCloud className="text-4xl text-blue-600" />,
            title: "Storm Damage Restoration",
            description: "Comprehensive storm damage restoration Houston for flooding and weather-related issues.",
            link: "/storm-damage-restoration-houston",
        },
    ];

    return (
        <section className="py-16 sm:py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Complete Water Damage Services in Houston
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        From emergency water extraction to complete property restoration, we handle all aspects of water damage recovery.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Link
                            key={index}
                            href={service.link}
                            className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100"
                        >
                            <div className="mb-4">{service.icon}</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 mb-4">{service.description}</p>
                            <span className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center">
                                Learn More
                                <svg
                                    className="ml-2 w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                    />
                                </svg>
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
