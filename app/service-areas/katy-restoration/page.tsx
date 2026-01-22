import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/katy-restoration" },
    title: "Katy Water Damage Restoration | Residential & Commercial",
    description: "Fast water damage cleanup in Katy, TX. Serving 77494 and 77449 with 24/7 emergency extracton and mold remediation.",
};

export default function KatyPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-900/50 border border-green-500/30 text-green-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Katy, TX
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Katy Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Protecting Katy homes and businesses from floods and pipe bursts. We act fast to preserve your property value in the West Houston suburbs.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-green-600 rounded-full hover:bg-green-700">
                            <FiPhone className="mr-2" /> Emergency Dispatch: Katy
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">West Houston Specialists</h2>
                        <p>
                            From Cinco Ranch to Old Katy, our technicians understand the local infrastructure. We provide full <Link href="/residential-water-damage-restoration-houston" className="text-green-600 font-bold hover:underline">Residential Services</Link> for single-family homes and estates.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <p className="text-gray-600 mb-6">
                                We also have rapid response units stationed to cover the Energy Corridor and Memorial areas.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link href="#" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-green-500 hover:text-green-600 transition-colors">
                                    <FiMapPin /> Memorial
                                </Link>
                                <Link href="#" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-green-500 hover:text-green-600 transition-colors">
                                    <FiMapPin /> Energy Corridor
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
