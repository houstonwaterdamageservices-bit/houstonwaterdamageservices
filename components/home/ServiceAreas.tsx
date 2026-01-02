"use client";

import { useState } from "react";
import Image from "next/image";
import { FiMapPin, FiNavigation, FiCrosshair, FiCheck, FiMaximize2 } from "react-icons/fi";

export default function ServiceAreas() {
    const [activeArea, setActiveArea] = useState<string | null>("Downtown");

    const areas = [
        { name: "Downtown", top: 50, left: 50, label: "Central Hub" },
        { name: "Midtown", top: 56, left: 52, label: "Central" },
        { name: "The Heights", top: 42, left: 48, label: "Inner Loop" },
        { name: "Montrose", top: 54, left: 45, label: "Inner Loop" },
        { name: "Memorial", top: 48, left: 30, label: "West Side" },
        { name: "West University", top: 58, left: 40, label: "Inner Loop" },
        { name: "Galleria", top: 50, left: 35, label: "Commercial" },
        { name: "Katy", top: 45, left: 15, label: "Far West" },
        { name: "Sugar Land", top: 80, left: 25, label: "Southwest" },
        { name: "Pasadena", top: 60, left: 80, label: "Southeast" },
        { name: "Pearland", top: 85, left: 55, label: "South" },
        { name: "Cypress", top: 15, left: 25, label: "Northwest" },
        { name: "Spring", top: 12, left: 50, label: "North" },
    ];

    return (
        <section className="py-24 sm:py-32 bg-slate-50 relative overflow-hidden">
            {/* Background Grid Pattern - Subtle on Light Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

                    {/* LEFT COLUMN: Content & List */}
                    <div className="w-full lg:w-5/12 order-2 lg:order-1">
                        <div className="mb-10">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4 shadow-sm">
                                <FiMapPin className="text-primary-600" /> Service Coverage
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                                Serving Greater <span className="text-primary-600">Houston</span>
                            </h2>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                Our rapid-response units are strategically stationed across the metro area to ensure 60-minute arrival times.
                            </p>
                        </div>

                        {/* Interactive List Grid */}
                        <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar-light">
                            {areas.map((area) => (
                                <div
                                    key={area.name}
                                    onMouseEnter={() => setActiveArea(area.name)}
                                    role="button"
                                    tabIndex={0}
                                    className={`group relative flex items-center justify-between px-5 py-4 rounded-xl text-left transition-all duration-300 border cursor-pointer outline-none focus:ring-2 focus:ring-primary-500 ${activeArea === area.name
                                        ? "bg-white border-primary-500 shadow-md scale-[1.02] z-10"
                                        : "bg-white border-slate-200 hover:border-primary-200 hover:shadow-sm"
                                        }`}
                                >
                                    <div>
                                        <span className={`block font-bold transition-colors ${activeArea === area.name ? "text-primary-700" : "text-slate-700"
                                            }`}>
                                            {area.name}
                                        </span>
                                        <span className="text-xs text-slate-400 font-medium tracking-wide uppercase">
                                            {area.label}
                                        </span>
                                    </div>

                                    {/* Active State Indicator */}
                                    <div className={`transition-all duration-300 ${activeArea === area.name ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                                        }`}>
                                        <FiNavigation className="text-primary-600 text-xl" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Call to Action Box */}
                        <div className="mt-10 p-6 bg-white rounded-xl border border-slate-200 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div>
                                <h3 className="font-bold text-slate-900 text-lg mb-1 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                    Live Dispatch
                                </h3>
                                <p className="text-slate-500 text-sm">Technicians available in your area now.</p>
                            </div>
                            <a href="tel:7135550199" className="whitespace-nowrap px-6 py-3 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/30">
                                Check Availability
                            </a>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: The Dark Navy Radar Visual */}
                    <div className="w-full lg:w-7/12 order-1 lg:order-2 relative aspect-square lg:aspect-auto lg:h-[700px] flex items-center justify-center pointer-events-none select-none">

                        {/* Map Container - DARK NAVY CIRCLE */}
                        <div className="relative w-full max-w-[600px] aspect-square bg-[#0B1120] rounded-full shadow-2xl shadow-primary-900/10 border-4 border-white/10 overflow-hidden">

                            {/* 1. Radar Background Elements (Dark Mode Inside) */}
                            <div className="absolute inset-0 rounded-full border border-white/10"></div>
                            <div className="absolute inset-[15%] rounded-full border border-white/5 border-dashed"></div>
                            <div className="absolute inset-[30%] rounded-full border border-white/10"></div>

                            {/* Radar Scan Gradient */}
                            <div className="absolute inset-0 rounded-full overflow-hidden animate-[spin_8s_linear_infinite]">
                                <div className="absolute top-0 left-1/2 w-1/2 h-1/2 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent origin-bottom-left -rotate-45 blur-sm"></div>
                            </div>

                            {/* 2. Crosshairs */}
                            <div className="absolute inset-0 opacity-20">
                                <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white"></div>
                                <div className="absolute left-0 right-0 top-1/2 h-px bg-white"></div>
                            </div>

                            {/* 3. Center Hub */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full flex items-center justify-center z-20 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                                <div className="relative w-16 h-16">
                                    <Image src="/logo/logo.png" alt="HQ" fill className="object-contain" />
                                </div>
                            </div>

                            {/* 4. Map Nodes (High Contrast on Dark) */}
                            {areas.map((area) => (
                                <div
                                    key={area.name}
                                    style={{ top: `${area.top}%`, left: `${area.left}%` }}
                                    className={`absolute w-0 h-0 flex items-center justify-center transition-all duration-500 z-30`}
                                >
                                    {/* The Node Dot */}
                                    <div className={`
                                        rounded-full transition-all duration-500 cursor-pointer
                                        ${activeArea === area.name
                                            ? "w-4 h-4 bg-cyan-400 shadow-[0_0_20px_cyan]"
                                            : "w-2.5 h-2.5 bg-slate-600 hover:bg-slate-400"
                                        }
                                    `}></div>

                                    {/* Active Pulse */}
                                    {activeArea === area.name && (
                                        <>
                                            <div className="absolute w-12 h-12 rounded-full border border-cyan-400/50 animate-ping"></div>
                                            <div className="absolute w-24 h-24 rounded-full border border-cyan-400/20 animate-[ping_2s_ease-out_infinite_0.3s]"></div>
                                        </>
                                    )}

                                    {/* Info Card Pop-up (Dark Theme) */}
                                    <div className={`
                                        absolute left-6 top-1/2 -translate-y-1/2 ml-4
                                        transition-all duration-300 origin-left
                                        ${activeArea === area.name
                                            ? "opacity-100 scale-100 translate-x-0"
                                            : "opacity-0 scale-90 -translate-x-4 pointer-events-none"
                                        }
                                    `}>
                                        <div className="bg-[#0f172a]/95 backdrop-blur-md border border-cyan-500/30 px-4 py-3 rounded-lg shadow-xl relative min-w-[150px] text-left">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-cyan-400"><FiCrosshair /></span>
                                                <span className="text-white font-bold text-sm">{area.name}</span>
                                            </div>
                                            <div className="flex items-center justify-between mt-2">
                                                <div className="flex items-center gap-1.5 text-[10px] text-green-400 font-bold bg-green-500/10 px-2 py-0.5 rounded-full">
                                                    <FiCheck /> COVERED
                                                </div>
                                                <div className="text-[10px] text-gray-400 font-mono flex items-center gap-1">
                                                    <FiMaximize2 /> 25m
                                                </div>
                                            </div>

                                            {/* Little arrow pointing to dot */}
                                            <div className="absolute w-2 h-2 bg-[#0f172a] border-b border-l border-cyan-500/30 transform rotate-45 -left-1.5 top-1/2 -translate-y-1/2"></div>
                                        </div>
                                        {/* Connector Line */}
                                        <div className="absolute right-full top-1/2 -translate-y-1/2 w-4 h-px bg-cyan-500/50"></div>
                                        <div className="absolute right-full top-1/2 -translate-y-1/2 w-1 h-1 bg-cyan-400 rounded-full translate-x-[1px]"></div>
                                    </div>

                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            <style jsx>{`
                .custom-scrollbar-light::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar-light::-webkit-scrollbar-track {
                    background: #f1f5f9;
                    border-radius: 4px;
                }
                .custom-scrollbar-light::-webkit-scrollbar-thumb {
                    background: #cbd5e1;
                    border-radius: 4px;
                }
                .custom-scrollbar-light::-webkit-scrollbar-thumb:hover {
                    background: #94a3b8;
                }
            `}</style>
        </section>
    );
}
