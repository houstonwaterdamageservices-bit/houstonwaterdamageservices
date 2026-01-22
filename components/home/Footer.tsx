"use client";

import Link from "next/link";
import Image from "next/image";
import { FiPhone, FiMail, FiMapPin, FiClock, FiFacebook, FiInstagram, FiTwitter, FiLinkedin, FiArrowRight } from "react-icons/fi";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const services = [
        { name: "Commercial Restoration", href: "/commercial-water-damage-restoration-houston" },
        { name: "Residential Restoration", href: "/residential-water-damage-restoration-houston" },
        { name: "Fire Damage Restoration", href: "/fire-water-damage-restoration-houston" },
        { name: "Mold Remediation", href: "/mold-remediation-removal-houston" },
        { name: "Sewage Cleanup", href: "/sewage-backup-cleanup-houston" },
        { name: "Storm & Flood Damage", href: "/storm-flood-damage-repair-houston" },
        { name: "Downtown Service Area", href: "/service-areas/downtown-houston" },
        { name: "Katy Service Area", href: "/service-areas/katy-restoration" },
    ];

    const quickLinks = [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about/houston-restoration-experts" },
        { name: "Our Process", href: "/water-damage-restoration-process" },
        { name: "Service Areas", href: "/service-areas" },
        { name: "Reviews", href: "/houston-water-damage-restoration-reviews" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <footer className="bg-slate-950 text-slate-400 font-sans border-t border-white/5 relative z-20">

            {/* Top Gradient Line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">

                    {/* Column 1: Brand & Bio (4 cols) */}
                    <div className="lg:col-span-4 space-y-8">
                        <Link href="/" className="inline-block relative" style={{ marginBottom: "-40px" }}>
                            {/* Logo Container with subtle glow */}
                            <div className="relative z-10">
                                <Image
                                    src="/logo/logo.png"
                                    alt="Houston Water Damage Services"
                                    width={200}
                                    height={60}
                                    className=""
                                    style={{ maxWidth: "200px", maxHeight: "112px", padding: "1px" }}
                                />
                            </div>
                            <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </Link>

                        <p className="text-slate-400 leading-relaxed text-sm max-w-sm">
                            Houston's premier water damage restoration experts. We provide rapid 24/7 emergency response to protect your property and peace of mind. Licensed, insured, and ready to deploy.
                        </p>

                        <div className="flex items-center gap-4">
                            {[FiFacebook, FiTwitter, FiInstagram, FiLinkedin].map((Icon, idx) => (
                                <a
                                    key={idx}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-1"
                                >
                                    <Icon className="text-lg" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Services (3 cols) */}
                    <div className="lg:col-span-3">
                        <h4 className="text-white font-bold tracking-wide uppercase text-sm mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                            Our Services
                        </h4>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li key={service.name}>
                                    <Link
                                        href={service.href}
                                        className="text-sm hover:text-blue-400 transition-colors flex items-center gap-2 group"
                                    >
                                        <FiArrowRight className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-blue-500" />
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Quick Links (2 cols) */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-bold tracking-wide uppercase text-sm mb-6 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                            Company
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm hover:text-blue-400 transition-colors block"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Emergency / Contact (3 cols) */}
                    <div className="lg:col-span-3">
                        <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/5 backdrop-blur-sm relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <FiPhone className="text-6xl text-white transform rotate-12" />
                            </div>

                            <h4 className="text-white font-bold mb-2">Emergency?</h4>
                            <p className="text-xs text-slate-400 mb-6 uppercase tracking-wider">24/7 Live Dispatch</p>

                            <a
                                href="tel:13053998248"
                                className="block text-2xl font-bold text-white hover:text-blue-400 transition-colors mb-1"
                            >
                                +1 (305) 399-8248
                            </a>
                            <a
                                href="mailto:help@houstonwater.com"
                                className="text-sm text-slate-500 hover:text-white transition-colors"
                            >
                                help@houstonwaterdamageservices.com
                            </a>

                            <div className="mt-6 pt-6 border-t border-white/5 flex items-start gap-3">
                                <FiMapPin className="text-blue-500 mt-1 flex-shrink-0" />
                                <span className="text-sm text-slate-400">
                                    Serving Houston, TX<br />and surrounding areas
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/5 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                        © {currentYear} Houston Water Damage Services. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="text-xs text-slate-500 hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="text-xs text-slate-500 hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="/sitemap" className="text-xs text-slate-500 hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
