import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/meyerland" },
    title: "Meyerland Water Damage Restoration | Flood Response Team",
    description: "Emergency flood cleanup in Meyerland (77096). We specialize in Brays Bayou flood recovery and rapid structural drying.",
};

export default function MeyerlandPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-900/50 border border-cyan-500/30 text-cyan-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Meyerland
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Meyerland Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            We know the risks of Brays Bayou. Our team is pre-positioned for rapid deployment to Meyerland homes during heavy rainfall events.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-cyan-600 rounded-full hover:bg-cyan-700">
                            <FiPhone className="mr-2" /> 24/7 Flood Response: 77096
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Flood Recovery Experts</h2>
                        <p>
                            Repeated flooding requires specialized drying techniques to save framing and prevent mold. Our <Link href="/storm-flood-damage-repair-houston" className="text-cyan-700 font-bold hover:underline">Flood Damage Specialists</Link> use industrial-grade dehumidifiers to protect your property investment.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/bellaire" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-cyan-500 hover:text-cyan-600 transition-colors">
                                    <FiMapPin /> Bellaire
                                </Link>
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> Westbury
                                </span>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
