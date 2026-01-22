"use client";

import { useState } from "react";
import Image from "next/image";
import { FiMapPin, FiNavigation, FiCrosshair, FiMaximize2 } from "react-icons/fi";

export default function ServiceAreas() {
    const [activeArea, setActiveArea] = useState<string | null>(null);

    // Approximate relative coordinates for the map overlay (Top/Left %)
    const serviceZones = [
        { name: "Downtown Houston", tag: "Commercial & High-Rise", top: 48, left: 52 },
        { name: "The Heights", tag: "Residential Historic", top: 38, left: 45 },
        { name: "Memorial", tag: "Flood Zone Specialist", top: 45, left: 30 },
        { name: "Bellaire", tag: "Residential Specialist", top: 58, left: 42 },
        { name: "Meyerland", tag: "Flood Response Team", top: 65, left: 38 },
        { name: "Galleria Area", tag: "Commercial Response", top: 52, left: 35 },
        { name: "Katy", tag: "West Houston Response", top: 42, left: 12 },
        { name: "Sugar Land", tag: "Southwest Region", top: 82, left: 25 },
        { name: "Spring", tag: "North Houston", top: 15, left: 50 },
        { name: "Cypress", tag: "Northwest Region", top: 20, left: 20 },
        { name: "Pearland", tag: "South Region", top: 85, left: 60 },
        { name: "Pasadena", tag: "Southeast Industrial", top: 60, left: 80 },
        { name: "Kingwood", tag: "Northeast Region", top: 18, left: 75 },
    ];

    return (
        <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gray-50 border border-gray-200 text-primary-700 rounded-full text-sm font-bold uppercase tracking-widest mb-6 shadow-sm">
                        <FiMapPin /> Service Coverage
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Houston Water Damage Service Areas
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Our rapid-response teams are stationed across the city to ensure 60-minute arrival times for Residential and Commercial properties near you.
                    </p>
                </div>

                <div className="relative w-full max-w-5xl mx-auto aspect-[4/3] md:aspect-[16/9] lg:aspect-[2/1] rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-gray-50">
                    {/* Minimalist Map Background */}
                    <Image
                        src="/images/houston_map_minimal.png"
                        alt="Map of Greater Houston Service Areas"
                        fill
                        className="object-cover opacity-90"
                        priority
                    />

                    {/* Overlay Gradient for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-white/20 pointer-events-none"></div>

                    {/* Interactive Pins */}
                    {/* Interactive Pins */}
                    {serviceZones.map((zone, index) => {
                        // Determine link based on name or use a default logic
                        const linkSlug = zone.name.toLowerCase().replace(/ /g, "-");
                        // Handle specific overrides if needed, or rely on the standard slug pattern we built
                        // e.g., "The Heights" -> "the-heights", "Downtown Houston" -> "downtown-houston"
                        // Special case for 'Katy' -> 'katy-restoration' based on previous context, but let's stick to standard first or map explicit links.

                        const getLink = (name: string) => {
                            if (name === "Katy") return "/service-areas/katy-restoration";
                            if (name === "Downtown Houston") return "/service-areas/downtown-houston";
                            if (name === "Energy Corridor") return "/service-areas/katy-restoration";
                            if (name === "Galleria Area") return "/service-areas/galleria";
                            return `/service-areas/${name.toLowerCase().replace(/ /g, "-")}`;
                        };

                        return (
                            <div
                                key={index}
                                className="absolute z-10 group"
                                style={{ top: `${zone.top}%`, left: `${zone.left}%` }}
                                onMouseEnter={() => setActiveArea(zone.name)}
                                onMouseLeave={() => setActiveArea(null)}
                            >
                                {/* Hit Area Expansion for better hover stability */}
                                <div className="absolute -inset-6 bg-transparent cursor-pointer"></div>

                                {/* Pin Pulse Effect */}
                                <div className="absolute -inset-4 bg-primary-500/20 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                                {/* Actual Pin */}
                                <div className="relative transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-300 group-hover:scale-125 group-hover:-translate-y-2">
                                    <FiMapPin className="text-3xl sm:text-4xl text-primary-600 drop-shadow-md" />
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-1 bg-black/20 rounded-full blur-[1px]"></div>
                                </div>

                                {/* Tooltip Card - Linkable & Interactable */}
                                <a
                                    href={getLink(zone.name)}
                                    className={`absolute left-1/2 bottom-full mb-3 -translate-x-1/2 transition-all duration-300 transform origin-bottom z-20 ${activeArea === zone.name ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-90 translate-y-2 invisible"
                                        }`}
                                >
                                    <div className="bg-white px-4 py-3 rounded-xl shadow-xl border border-gray-100 whitespace-nowrap min-w-[200px] hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-2 mb-2">
                                            <span className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{zone.name}</span>
                                            <div className="flex items-center gap-1 text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
                                                <FiNavigation className="text-[10px]" /> 30m
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-primary-600 font-medium bg-primary-50 px-2 py-1 rounded-md mb-1">
                                            <FiCrosshair /> {zone.tag}
                                        </div>
                                        <div className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
                                            <FiMaximize2 className="text-[10px]" /> Click to View Page
                                        </div>
                                        {/* Tooltip Arrow */}
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 w-3 h-3 bg-white transform rotate-45 border-b border-r border-gray-100 -mt-1.5"></div>
                                    </div>
                                </a>
                            </div>
                        );
                    })}
                </div>

                {/* Mobile List View (Visible only on small screens if map is too crowded, but keeping map focus for now) */}
                <div className="mt-8 text-center md:hidden">
                    <p className="text-sm text-gray-500 mb-2">Tap markers to view details</p>
                </div>

                {/* City-wide CTA */}
                <div className="mt-12 text-center">
                    <a
                        href="/service-areas"
                        className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-primary-600 rounded-full shadow-lg hover:bg-primary-700 hover:shadow-primary-500/30 hover:-translate-y-0.5"
                    >
                        Check Availability in Your Area
                    </a>
                </div>
            </div>
        </section>
    );
}
