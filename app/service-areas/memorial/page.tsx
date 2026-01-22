import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/memorial" },
    title: "Memorial Water Damage Restoration | Flood Response Team",
    description: "Rapid water damage response for Memorial, TX (77024). Specialized in Buffalo Bayou flood cleanup and estate restoration.",
};

export default function MemorialPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-900/50 border border-teal-500/30 text-teal-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Memorial
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Memorial Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Discreet, professional restoration for Memorial villages and estates. We specialize in handling large-loss claims and high-value property recovery.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-teal-600 rounded-full hover:bg-teal-700">
                            <FiPhone className="mr-2" /> 24/7 Priority Response
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Flood Zone Experts</h2>
                        <p>
                            Homes near Buffalo Bayou face unique risks. Our team monitors <Link href="/storm-flood-damage-repair-houston" className="text-teal-700 font-bold hover:underline">reservoir releases</Link> and is equipped with high-volume extractors to manage sudden rising water events in the 77024 area.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Serving The Villages</h3>
                            <div className="flex flex-wrap gap-4">
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> Piney Point
                                </span>
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> Bunker Hill
                                </span>
                                <Link href="/service-areas/katy-restoration" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-teal-500 hover:text-teal-600 transition-colors">
                                    <FiMapPin /> Katy / Energy Corridor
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
