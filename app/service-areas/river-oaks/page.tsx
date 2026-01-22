import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/river-oaks" },
    title: "River Oaks Water Damage Restoration | Luxury Estate Services",
    description: "Premier water damage cleanup for River Oaks (77019). discreet, white-glove service for luxury estates, high-value art, and custom interiors.",
};

export default function RiverOaksPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 border border-slate-600 text-slate-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: River Oaks
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            River Oaks Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Discreet, white-glove restoration services for Houston's most prestigious neighborhood. We protect high-value assets and custom interiors.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-slate-700 rounded-full hover:bg-slate-600">
                            <FiPhone className="mr-2" /> Private Client Dispatch
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Estate & Luxury Property Care</h2>
                        <p>
                            We understand the value of privacy and precision. Our specialized teams use advanced thermal imaging to detect hidden water behind custom millwork and marble without causing unnecessary damage. We offer specialized <Link href="/residential-water-damage-restoration-houston" className="text-slate-900 font-bold hover:underline">restoration for custom homes</Link>.
                        </p>

                        <div className="grid md:grid-cols-2 gap-6 my-8">
                            <div className="bg-slate-50 p-6 rounded-xl">
                                <h3 className="text-lg font-bold text-slate-900 mb-2">High-Value Asset Protection</h3>
                                <p className="text-sm text-slate-600">
                                    Protocols for protecting fine art, antiques, and imported materials during the drying process.
                                </p>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-xl">
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Private Drainage Issues</h3>
                                <p className="text-sm text-slate-600">
                                    Expertise in managing water intrusion from private drainage systems and landscape runoff common in estate properties.
                                </p>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/galleria" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-slate-500 hover:text-slate-800 transition-colors">
                                    <FiMapPin /> Galleria
                                </Link>
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> Upper Kirby
                                </span >
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
