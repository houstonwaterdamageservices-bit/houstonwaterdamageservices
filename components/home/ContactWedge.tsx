"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FiMessageSquare, FiX, FiPhone, FiUser, FiSend, FiCheckCircle } from "react-icons/fi";

export default function ContactWedge() {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        message: ""
    });

    // Close on escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Request Sent! We will contact you immediately.");
        setIsOpen(false);
        setFormData({ name: "", phone: "", message: "" });
    };

    return (
        <>
            {/* The Wedge Trigger - High Z-Index to stay on top */}
            <div className="fixed top-1/2 right-0 z-[100] transform -translate-y-1/2 flex items-center">
                <button
                    onClick={() => setIsOpen(true)}
                    className={`
                        bg-blue-600 text-white shadow-2xl rounded-l-lg py-4 px-2
                        flex flex-col items-center gap-3
                        transition-all duration-300 ease-in-out
                        hover:bg-blue-700 hover:pl-4
                        ${isOpen ? "translate-x-full" : "translate-x-0"}
                    `}
                    aria-label="Open Contact Form"
                >
                    <FiMessageSquare className="text-xl animate-pulse" />
                    <span
                        className="text-xs font-bold tracking-widest uppercase whitespace-nowrap"
                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                        Get Quote
                    </span>
                </button>
            </div>

            {/* Modal Overlay & Container - Highest Z-Index */}
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">

                    {/* Dark Blurred Backdrop */}
                    <div
                        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity duration-300"
                        onClick={() => setIsOpen(false)}
                    ></div>

                    {/* Centered Modal Card - Compacted Layout */}
                    <div className="relative w-full max-w-md bg-slate-900 rounded-2xl overflow-hidden shadow-2xl animate-zoom-in border border-white/10">

                        {/* 1. Heroic Background Image */}
                        <div className="absolute inset-0 z-0">
                            <Image
                                src="/images/restoration_hero_v3.png"
                                alt="Background"
                                fill
                                className="object-cover object-center opacity-40"
                            />
                            {/* Dark Blue Overlay */}
                            <div className="absolute inset-0 bg-blue-900/60 mix-blend-multiply"></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-3 right-3 z-20 bg-white/10 hover:bg-red-500/20 text-white/50 hover:text-red-400 p-1.5 rounded-full transition-colors backdrop-blur-md border border-white/5"
                        >
                            <FiX className="text-lg" />
                        </button>

                        {/* Content Container (Glassmorphism) - Compact Padding */}
                        <div className="relative z-10 p-6">

                            {/* Header - Compact */}
                            <div className="text-center mb-5">
                                <h3 className="text-2xl font-black text-white mb-1 leading-none flex items-center justify-center gap-2">
                                    <span className="w-1.5 h-6 bg-blue-500 rounded-full inline-block"></span>
                                    QUICK ESTIMATE
                                </h3>
                                <p className="text-blue-200 text-xs font-medium">Fast Response • 24/7 Availability</p>
                            </div>

                            {/* Emergency Banner - Compact */}
                            <div className="bg-blue-600/20 border border-blue-500/30 rounded-lg p-2.5 mb-5 flex items-center gap-3 backdrop-blur-sm">
                                <div className="bg-blue-600 p-1.5 rounded-md text-white shadow-lg shadow-blue-600/20">
                                    <FiPhone className="text-base" />
                                </div>
                                <div className="leading-tight">
                                    <p className="text-[9px] font-bold uppercase text-blue-200 tracking-wider">Emergency Line</p>
                                    <p className="text-white font-bold text-base">+1 (305) 399-8248</p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-3">
                                <div className="space-y-1">
                                    <label htmlFor="modal-name" className="block text-blue-100 font-bold text-[10px] uppercase tracking-wider ml-1">Full Name</label>
                                    <div className="relative group">
                                        <FiUser className="absolute top-3 left-3 text-blue-300/50 text-sm pointer-events-none group-focus-within:text-blue-400 transition-colors" />
                                        <input
                                            id="modal-name"
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-slate-900/60 border border-blue-500/30 rounded-lg py-2.5 pl-9 pr-3 text-sm text-white placeholder-blue-300/30 focus:border-blue-400 focus:ring-1 focus:ring-blue-500/50 focus:outline-none transition-all hover:bg-slate-900/80"
                                            placeholder="Your Name"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="modal-phone" className="block text-blue-100 font-bold text-[10px] uppercase tracking-wider ml-1">Phone Number</label>
                                    <div className="relative group">
                                        <FiPhone className="absolute top-3 left-3 text-blue-300/50 text-sm pointer-events-none group-focus-within:text-blue-400 transition-colors" />
                                        <input
                                            id="modal-phone"
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full bg-slate-900/60 border border-blue-500/30 rounded-lg py-2.5 pl-9 pr-3 text-sm text-white placeholder-blue-300/30 focus:border-blue-400 focus:ring-1 focus:ring-blue-500/50 focus:outline-none transition-all hover:bg-slate-900/80"
                                            placeholder="+1 (305) 399-8248"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="modal-details" className="block text-blue-100 font-bold text-[10px] uppercase tracking-wider ml-1">Details</label>
                                    <textarea
                                        id="modal-details"
                                        rows={2}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-slate-900/60 border border-blue-500/30 rounded-lg py-2.5 px-3 text-sm text-white placeholder-blue-300/30 focus:border-blue-400 focus:ring-1 focus:ring-blue-500/50 focus:outline-none transition-all resize-none hover:bg-slate-900/80"
                                        placeholder="Brief damage description..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black py-3.5 rounded-lg shadow-lg shadow-blue-600/30 transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 group mt-2 text-sm"
                                >
                                    <FiSend className="text-base group-hover:translate-x-1 transition-transform" />
                                    SUBMIT REQUEST
                                </button>

                                <div className="flex items-center justify-center gap-1.5 text-blue-200/60 text-[9px] uppercase font-bold tracking-widest mt-3">
                                    <FiCheckCircle className="text-green-400" />
                                    <span>Live Dispatch</span>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            <style jsx global>{`
                @keyframes zoomIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-zoom-in {
                    animation: zoomIn 0.2s ease-out forwards;
                }
            `}</style>
        </>
    );
}
