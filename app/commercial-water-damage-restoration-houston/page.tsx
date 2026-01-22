import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiPhone, FiCheckCircle, FiClock, FiBriefcase } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/commercial-water-damage-restoration-houston" },
    title: "Commercial Water Damage Restoration Houston | 24/7 Business Recovery",
    description: "Minimize business downtime with our rapid commercial water damage restoration services in Houston. We handle offices, retail, and high-rises. 24/7 Emergency Response.",
};

export default function CommercialWaterDamage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                {/* Hero Section */}
                <section className="relative bg-[#0B1120] py-24 sm:py-32 text-center text-white overflow-hidden">
                    <div className="absolute inset-0 z-0 opacity-20 bg-[url('/images/hero-1.png')] bg-cover bg-center"></div>
                    <div className="relative z-10 max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-900/50 border border-blue-500/30 text-blue-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiBriefcase /> Commercial Services
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                            Commercial Water Damage Restoration Services in Houston
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Minimize downtime. We provide discreet, rapid extraction for offices, retail, and high-rises.
                        </p>
                        <a
                            href="tel:13053998248"
                            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all bg-blue-600 rounded-full hover:bg-blue-700 shadow-lg"
                        >
                            <FiPhone className="mr-3" /> Call 24/7: +1 (305) 399-8248
                        </a>
                    </div>
                </section>

                {/* Main Content */}
                <section className="py-20 px-4 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Rapid Business Recovery
                        </h2>
                        <p className="text-lg text-gray-600 mb-6">
                            Water damage can halt operations and cause significant revenue loss. Our **Houston commercial water damage restoration** team specializes in fast, efficient recovery to get your business back up and running.
                        </p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-start gap-3">
                                <FiCheckCircle className="text-blue-600 text-xl mt-1" />
                                <div>
                                    <strong className="block text-gray-900">Minimize Business Interruption</strong>
                                    <span className="text-gray-600">We work around your schedule to limit downtime.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <FiCheckCircle className="text-blue-600 text-xl mt-1" />
                                <div>
                                    <strong className="block text-gray-900">Industrial Drying Equipment</strong>
                                    <span className="text-gray-600">High-capacity desiccant dehumidifiers for large spaces.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <FiCheckCircle className="text-blue-600 text-xl mt-1" />
                                <div>
                                    <strong className="block text-gray-900">Large-Loss Recovery</strong>
                                    <span className="text-gray-600">Scalable resources for multi-story buildings and warehouses.</span>
                                </div>
                            </li>
                        </ul>
                        <p className="text-gray-600">
                            From sprinkler malfunctions to storm flooding, we follow a strict{" "}
                            <Link href="/water-damage-restoration-process" className="text-blue-600 font-bold hover:underline">
                                restoration process
                            </Link>{" "}
                            to ensure safety and compliance.
                        </p>
                    </div>
                    <div className="relative h-[500px] bg-gray-100 rounded-2xl overflow-hidden shadow-xl">
                        {/* Placeholder for commercial specific image - using generic for now */}
                        <div className="absolute inset-0">
                            <img
                                src="/images/commercial-restoration.png"
                                alt="Commercial Water Damage Restoration in Houston"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
