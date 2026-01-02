import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { FiArrowRight } from "react-icons/fi";

export const metadata: Metadata = {
    title: "Sitemap | Houston Water Damage Services",
    description: "Sitemap for Houston Water Damage Services. Easily navigate our website and find the information you need.",
};

export default function SitemapPage() {
    const mainPages = [
        { name: "Home", href: "/" },
        { name: "About Us", href: "/about" },
        { name: "Service Areas", href: "/service-areas" },
        { name: "Reviews", href: "/reviews" },
        { name: "Contact", href: "/contact" },
    ];

    const services = [
        { name: "Emergency Restoration", href: "/emergency-restoration-houston" },
        { name: "Water Damage Restoration", href: "/water-damage-restoration-houston-tx" },
        { name: "Fire Damage Restoration", href: "/fire-damage-restoration-houston" },
        { name: "Mold Removal", href: "/mold-removal-houston" },
        { name: "Sewage Cleanup", href: "/sewage-cleanup-houston" },
        { name: "Storm Damage Restoration", href: "/storm-damage-restoration-houston" },
    ];

    const legal = [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Sitemap", href: "/sitemap" },
    ];

    return (
        <>
            <Header />
            <main className="pt-32 pb-24 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">Sitemap</h1>
                    <p className="text-lg text-slate-500 mb-12">Overview of available pages and services on our website.</p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {/* Main Pages */}
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Main Pages</h2>
                            <ul className="space-y-4">
                                {mainPages.map((page) => (
                                    <li key={page.name}>
                                        <Link href={page.href} className="flex items-center text-slate-600 hover:text-blue-600 transition-colors group">
                                            <FiArrowRight className="mr-2 text-slate-300 group-hover:text-blue-600 transition-colors" />
                                            {page.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Our Services</h2>
                            <ul className="space-y-4">
                                {services.map((service) => (
                                    <li key={service.name}>
                                        <Link href={service.href} className="flex items-center text-slate-600 hover:text-blue-600 transition-colors group">
                                            <FiArrowRight className="mr-2 text-slate-300 group-hover:text-blue-600 transition-colors" />
                                            {service.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal */}
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Legal & Support</h2>
                            <ul className="space-y-4">
                                {legal.map((item) => (
                                    <li key={item.name}>
                                        <Link href={item.href} className="flex items-center text-slate-600 hover:text-blue-600 transition-colors group">
                                            <FiArrowRight className="mr-2 text-slate-300 group-hover:text-blue-600 transition-colors" />
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
