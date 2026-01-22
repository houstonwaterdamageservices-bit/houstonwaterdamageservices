import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { FiArrowRight } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/sitemap" },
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

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                                <li>
                                    <Link href="/water-damage-restoration-process" className="flex items-center text-slate-600 hover:text-blue-600 transition-colors group">
                                        <FiArrowRight className="mr-2 text-slate-300 group-hover:text-blue-600 transition-colors" />
                                        Our Restoration Process
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Our Services</h2>
                            <ul className="space-y-4">
                                <li>
                                    <Link href="/commercial-water-damage-restoration-houston" className="flex items-center text-slate-900 font-bold hover:text-blue-600 transition-colors group">
                                        <FiArrowRight className="mr-2 text-blue-500 group-hover:text-blue-600 transition-colors" />
                                        Commercial Restoration
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/residential-water-damage-restoration-houston" className="flex items-center text-slate-900 font-bold hover:text-blue-600 transition-colors group">
                                        <FiArrowRight className="mr-2 text-blue-500 group-hover:text-blue-600 transition-colors" />
                                        Residential Restoration
                                    </Link>
                                </li>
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

                        {/* Service Areas */}
                        <div>
                            <h2 className="text-xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">Service Locations</h2>
                            <ul className="space-y-2 text-sm">
                                {[
                                    { name: "Downtown Houston", href: "/service-areas/downtown-houston" },
                                    { name: "The Heights", href: "/service-areas/the-heights" },
                                    { name: "Galleria / Uptown", href: "/service-areas/galleria" },
                                    { name: "Katy", href: "/service-areas/katy-restoration" },
                                    { name: "The Woodlands", href: "/service-areas/the-woodlands" },
                                    { name: "Sugar Land", href: "/service-areas/sugar-land" },
                                    { name: "Spring", href: "/service-areas/spring" },
                                    { name: "Cypress", href: "/service-areas/cypress" },
                                    { name: "Pearland", href: "/service-areas/pearland" },
                                    { name: "League City", href: "/service-areas/league-city" },
                                    { name: "Pasadena", href: "/service-areas/pasadena" },
                                    { name: "Baytown", href: "/service-areas/baytown" },
                                    { name: "Missouri City", href: "/service-areas/missouri-city" },
                                    { name: "Conroe (coming soon)", href: "#" },
                                ].map((area) => (
                                    <li key={area.name}>
                                        <Link href={area.href} className="flex items-center text-slate-600 hover:text-blue-600 transition-colors group">
                                            <span className="w-1.5 h-1.5 bg-slate-300 rounded-full mr-2 group-hover:bg-blue-600 transition-colors"></span>
                                            {area.name}
                                        </Link>
                                    </li>
                                ))}
                                <li>
                                    <Link href="/service-areas" className="text-blue-600 hover:underline text-xs mt-2 block">
                                        View All Service Areas →
                                    </Link>
                                </li>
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
