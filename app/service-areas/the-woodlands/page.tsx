import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/the-woodlands" },
    title: "The Woodlands Water Damage Restoration | North Houston",
    description: "Expert water damage cleanup for The Woodlands (77380). Specializing in storm runoff, Spring Creek flooding, and pipe burst restoration.",
};

export default function WoodlandsPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-900/50 border border-green-500/30 text-green-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: The Woodlands
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            The Woodlands Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Protecting homes in the forest. We specialize in handling water damage from tree falls, storm runoff, and Spring Creek overflow.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-green-600 rounded-full hover:bg-green-700">
                            <FiPhone className="mr-2" /> 24/7 Woodlands Dispatch
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Nature & Infrastructure</h2>
                        <p>
                            Living in The Woodlands brings unique risks. Rapid runoff from deforestation and heavy rains can overwhelm local drainage. Our team monitors <Link href="/storm-flood-damage-repair-houston" className="text-green-700 font-bold hover:underline">Spring Creek levels</Link> to be ready for mobilization.
                        </p>

                        <div className="bg-green-50 p-6 rounded-xl border border-green-100 my-8">
                            <h3 className="text-xl font-bold text-green-900 mb-2">Corporate & Residential</h3>
                            <p className="text-green-800">
                                We serve both the Town Center commercial district and residential villages like Grogan's Mill and Panther Creek with scalable restoration solutions.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/spring" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-green-500 hover:text-green-600 transition-colors">
                                    <FiMapPin /> Spring
                                </Link>
                                <Link href="/service-areas/cypress" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-green-500 hover:text-green-600 transition-colors">
                                    <FiMapPin /> Cypress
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
