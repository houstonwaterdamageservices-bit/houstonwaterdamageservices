"use client";

import Image from "next/image";
import Link from "next/link";
import { FiClock, FiDroplet, FiZap, FiAlertTriangle, FiTrash2, FiCloud, FiArrowRight } from "react-icons/fi";

export default function ServicesGrid() {
    const services = [
        {
            title: "Residential & Emergency Extraction",
            description: "Immediate response for urgent water damage emergencies any time, day or night.",
            link: "/residential-water-damage-restoration-houston",
            image: "/images/services/emergency-restoration.png",
            icon: FiClock,
        },
        {
            title: "Commercial Water Damage",
            description: "Complete Houston water damage remediation from extraction to full restoration.",
            link: "/commercial-water-damage-restoration-houston",
            image: "/images/services/commercial_water_damage.png",
            icon: FiDroplet,
        },
        {
            title: "Fire & Water Restoration",
            description: "Expert fire damage restoration Houston services for smoke, soot, and water damage.",
            link: "/fire-water-damage-restoration-houston",
            image: "/images/services/fire-damage.png",
            icon: FiZap,
        },
        {
            title: "Mold Remediation & Removal",
            description: "Professional mold removal Houston services with thorough inspection and remediation.",
            link: "/mold-remediation-removal-houston",
            image: "/images/services/mold-removal.png",
            icon: FiAlertTriangle,
        },
        {
            title: "Sewage Backup Cleanup",
            description: "Safe sewage cleanup Houston with proper sanitation and biohazard handling.",
            link: "/sewage-backup-cleanup-houston",
            image: "/images/services/sewage-cleanup.png",
            icon: FiTrash2,
        },
        {
            title: "Storm & Flood Restoration",
            description: "Comprehensive storm damage restoration Houston for flooding and weather-related issues.",
            link: "/storm-flood-damage-repair-houston",
            image: "/images/services/storm-damage.png",
            icon: FiCloud,
        },
    ];

    return (
        <section className="py-20 sm:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Our Houston Water Damage Restoration Services
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        We provide comprehensive restoration services backed by industry-leading expertise and advanced technology.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Link
                            key={index}
                            href={service.link}
                            className="group relative h-[450px] overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500"
                        >
                            {/* Background Image with Zoom Effect */}
                            <div className="absolute inset-0 w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-110">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            </div>

                            {/* Gradient Overlays */}
                            {/* Default darker bottom for text readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-60" />
                            {/* Hover overlay for better text contrast/focus */}
                            <div className="absolute inset-0 bg-primary-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[2px]" />

                            {/* Content Container */}
                            <div className="absolute bottom-0 left-0 w-full p-8 text-white transform transition-transform duration-500 ease-in-out translate-y-[60px] group-hover:translate-y-0">
                                {/* Icon Badge */}
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:bg-accent-500 group-hover:scale-110">
                                    <service.icon className="text-2xl text-white" />
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold mb-2 group-hover:mb-4 transition-all duration-500">
                                    {service.title}
                                </h3>

                                {/* Description (Reveal on Hover) */}
                                <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
                                    <p className="text-gray-100 mb-6 leading-relaxed text-sm sm:text-base border-l-2 border-accent-400 pl-4">
                                        {service.description}
                                    </p>

                                    <span className="inline-flex items-center text-accent-300 font-bold tracking-wide uppercase text-sm group-hover:text-white transition-colors">
                                        View Service
                                        <FiArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
