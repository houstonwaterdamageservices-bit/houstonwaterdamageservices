"use client";

import { useState } from "react";
import Image from "next/image";
import { FiSend, FiCheckCircle } from "react-icons/fi";

export default function EstimateForm() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        address: "",
        service: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        alert("Thank you! We'll contact you shortly to discuss your estimate.");
        setFormData({
            name: "",
            phone: "",
            email: "",
            address: "",
            service: "",
            message: "",
        });
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <section id="estimate" className="relative py-24 sm:py-32 overflow-hidden flex items-center justify-center min-h-[900px]">

            {/* 1. Heroic Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/restoration_hero_v3.png"
                    alt="Houston Water Damage Restoration Team"
                    fill
                    className="object-cover object-center"
                    quality={90}
                    priority
                />
                {/* Dark Blue Overlay for readability */}
                <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50"></div>
            </div>

            {/* 2. "Mild Logo" Watermark Overlay */}
            <div className="absolute top-10 left-10 opacity-[0.07] z-0 pointer-events-none w-1/2 h-1/2">
                <Image
                    src="/logo/logo.png"
                    alt="Brand Logo Watermark"
                    width={600}
                    height={200}
                    className="object-contain w-full h-full"
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

                {/* SEO Rich Header */}
                <div className="text-center mb-16 relative">
                    {/* Floating Logo Badge */}
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-8 shadow-2xl animate-float">
                        <Image
                            src="/logo/logo.png"
                            alt="Logo"
                            width={64}
                            height={64}
                            className="object-contain"
                        />
                    </div>

                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 uppercase tracking-tight leading-tight drop-shadow-lg">
                        Houston Water Damage online  <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                            booking Services
                        </span>
                    </h2>
                    <p className="text-xl text-blue-100 font-medium max-w-3xl mx-auto drop-shadow-md">
                        Complete our <span className="text-white font-bold">Online Contact Form</span> below for immediate assistance.
                        Live dispatch available 24/7 for emergency water, fire, and mold restoration queries.
                    </p>
                </div>

                {/* Glassmorphism Form Container */}
                <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] p-8 sm:p-12 shadow-2xl relative overflow-hidden group">

                    {/* Subtle Sheen Effect */}
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none opacity-50"></div>

                    <form onSubmit={handleSubmit} className="relative z-10 grid md:grid-cols-2 gap-x-8 gap-y-6">

                        <div className="md:col-span-2 mb-2">
                            <h3 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
                                <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                                Online Query Form
                            </h3>
                            <p className="text-blue-200 text-sm">Tell us about your restoration needs.</p>
                        </div>

                        {/* Name */}
                        <div className="group">
                            <label htmlFor="name" className="block text-blue-100 font-bold mb-2 text-sm uppercase tracking-wider">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-900/50 border border-blue-500/30 rounded-xl px-5 py-3.5 text-white placeholder-blue-300/50 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/50 focus:outline-none transition-all hover:bg-slate-900/70"
                                placeholder="Your Name"
                            />
                        </div>

                        {/* Phone */}
                        <div className="group">
                            <label htmlFor="phone" className="block text-blue-100 font-bold mb-2 text-sm uppercase tracking-wider">Phone Number</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-900/50 border border-blue-500/30 rounded-xl px-5 py-3.5 text-white placeholder-blue-300/50 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/50 focus:outline-none transition-all hover:bg-slate-900/70"
                                placeholder="+1 (305) 399-8248"
                            />
                        </div>

                        {/* Email */}
                        <div className="group md:col-span-2">
                            <label htmlFor="email" className="block text-blue-100 font-bold mb-2 text-sm uppercase tracking-wider">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-900/50 border border-blue-500/30 rounded-xl px-5 py-3.5 text-white placeholder-blue-300/50 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/50 focus:outline-none transition-all hover:bg-slate-900/70"
                                placeholder="name@company.com"
                            />
                        </div>

                        {/* Service Type */}
                        <div className="group">
                            <label htmlFor="service" className="block text-blue-100 font-bold mb-2 text-sm uppercase tracking-wider">Service Needed</label>
                            <div className="relative">
                                <select
                                    id="service"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-slate-900/50 border border-blue-500/30 rounded-xl px-5 py-3.5 text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-500/50 focus:outline-none transition-all hover:bg-slate-900/70 appearance-none cursor-pointer"
                                >
                                    <option value="" className="bg-slate-900 text-slate-400">Select Service Type...</option>
                                    <option value="Emergency Restoration" className="bg-slate-900">Emergency Restoration</option>
                                    <option value="Water Damage Restoration" className="bg-slate-900">Water Damage Restoration</option>
                                    <option value="Fire Damage Restoration" className="bg-slate-900">Fire Damage Restoration</option>
                                    <option value="Mold Removal" className="bg-slate-900">Mold Removal</option>
                                    <option value="Sewage Cleanup" className="bg-slate-900">Sewage Cleanup</option>
                                    <option value="Storm Damage Restoration" className="bg-slate-900">Storm Damage Restoration</option>
                                </select>
                                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="group">
                            <label htmlFor="address" className="block text-blue-100 font-bold mb-2 text-sm uppercase tracking-wider">Property Zip Code</label>
                            <input
                                type="text"
                                id="address"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                                className="w-full bg-slate-900/50 border border-blue-500/30 rounded-xl px-5 py-3.5 text-white placeholder-blue-300/50 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/50 focus:outline-none transition-all hover:bg-slate-900/70"
                                placeholder="e.g. 77001"
                            />
                        </div>

                        {/* Message */}
                        <div className="group md:col-span-2">
                            <label htmlFor="message" className="block text-blue-100 font-bold mb-2 text-sm uppercase tracking-wider">Project Details</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows={3}
                                className="w-full bg-slate-900/50 border border-blue-500/30 rounded-xl px-5 py-3.5 text-white placeholder-blue-300/50 focus:border-blue-400 focus:ring-2 focus:ring-blue-500/50 focus:outline-none transition-all resize-none hover:bg-slate-900/70"
                                placeholder="Briefly describe the damage or inquiry..."
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="md:col-span-2 mt-4">
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black text-lg py-5 rounded-xl shadow-lg shadow-blue-600/30 transform transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 group-hover:animate-pulse-slow"
                            >
                                <FiSend className="text-xl" />
                                SUBMIT BOOKING REQUEST
                            </button>
                            <div className="flex items-center justify-center gap-2 mt-4 text-blue-200 text-sm font-medium">
                                <FiCheckCircle className="text-green-400" />
                                <span>Fast Response Guaranteed • Confidential • Free Estimate</span>
                            </div>
                        </div>

                    </form>
                </div>

            </div>

            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
                 @keyframes pulse-slow {
                    0%, 100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
                    50% { box-shadow: 0 0 20px 0 rgba(59, 130, 246, 0.7); }
                }
                .group-hover\:animate-pulse-slow:hover {
                    animation: pulse-slow 2s infinite;
                }
            `}</style>
        </section>
    );
}
