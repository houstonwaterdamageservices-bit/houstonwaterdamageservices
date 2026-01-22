"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { FiPhone, FiMenu, FiX, FiChevronDown } from "react-icons/fi";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToEstimate = (e: React.MouseEvent) => {
        e.preventDefault();
        const element = document.getElementById("estimate");
        element?.scrollIntoView({ behavior: "smooth" });
        setIsMobileMenuOpen(false);
    };

    const services = [
        { name: "Emergency Restoration", href: "/emergency-restoration-houston" },
        { name: "Water Damage Restoration", href: "/water-damage-restoration-houston-tx" },
        { name: "Fire Damage Restoration", href: "/fire-water-damage-restoration-houston" },
        { name: "Mold Removal", href: "/mold-remediation-removal-houston" },
        { name: "Sewage Cleanup", href: "/sewage-backup-cleanup-houston" },
        { name: "Storm Damage Restoration", href: "/storm-flood-damage-repair-houston" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/logo/logo.png"
                            alt="Houston Water Damage Services"
                            width={240}
                            height={72}
                            className="h-16 w-auto"
                            priority
                            style={{ height: "150px" }}
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-1">
                        <Link
                            href="/"
                            className="px-4 py-2 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all font-medium"
                        >
                            Home
                        </Link>

                        {/* Services Dropdown - Fixed hover behavior */}
                        <div
                            className="relative group"
                            onMouseEnter={() => setIsServicesOpen(true)}
                            onMouseLeave={() => setIsServicesOpen(false)}
                        >
                            <button className="flex items-center px-4 py-2 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all font-medium">
                                Services
                                <FiChevronDown className={`ml-1 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Dropdown Menu with no gap */}
                            <div className={`absolute top-full left-0 mt-0 w-72 bg-white rounded-lg shadow-xl border border-gray-100 py-2 transition-all z-50 ${isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'}`}>
                                {services.map((service, index) => (
                                    <Link
                                        key={index}
                                        href={service.href}
                                        className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors border-l-4 border-transparent hover:border-primary-600"
                                    >
                                        <div className="font-semibold">{service.name}</div>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <Link
                            href="/service-areas"
                            className="px-4 py-2 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all font-medium"
                        >
                            Service Areas
                        </Link>

                        <Link
                            href="/about"
                            className="px-4 py-2 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all font-medium"
                        >
                            About
                        </Link>
                        <Link
                            href="/contact"
                            className="px-4 py-2 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all font-medium"
                        >
                            Contact
                        </Link>
                    </nav>

                    {/* Desktop CTAs */}
                    <div className="hidden lg:flex items-center space-x-4">
                        <a
                            href="tel:13053998248"
                            className="flex items-center bg-accent-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-accent-700 transition-colors shadow-md"
                        >
                            <FiPhone className="mr-2" />
                            +1 (305) 399-8248
                        </a>

                        <button
                            onClick={scrollToEstimate}
                            className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-md"
                        >
                            Get Free Estimate
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden p-2 text-gray-700 hover:text-primary-600 transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden py-4 border-t border-gray-200">
                        <nav className="flex flex-col space-y-4">
                            <Link
                                href="/"
                                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Home
                            </Link>

                            {/* Mobile Services Submenu */}
                            <div>
                                <button
                                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                                    className="flex items-center justify-between w-full text-gray-700 hover:text-primary-600 transition-colors font-medium"
                                >
                                    Services
                                    <FiChevronDown className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {isServicesOpen && (
                                    <div className="ml-4 mt-2 space-y-2">
                                        {services.map((service, index) => (
                                            <Link
                                                key={index}
                                                href={service.href}
                                                className="block text-gray-600 hover:text-primary-600 transition-colors text-sm"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                {service.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <Link
                                href="/service-areas"
                                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Service Areas
                            </Link>

                            <Link
                                href="/about"
                                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                About
                            </Link>
                            <Link
                                href="/contact"
                                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Contact
                            </Link>
                            <a
                                href="tel:13053998248"
                                className="flex items-center text-gray-700 hover:text-primary-600 transition-colors font-semibold pt-2 border-t border-gray-200"
                            >
                                <FiPhone className="mr-2" />
                                +1 (305) 399-8248
                            </a>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
