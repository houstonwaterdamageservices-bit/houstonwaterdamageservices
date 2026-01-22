import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/the-heights" },
    title: "The Heights Water Damage Restoration | Historic Home Specialists",
    description: "Expert water damage cleanup for The Heights (77008). We specialize in preserving historic properties and handling pier-and-beam water extraction.",
};

export default function HeightsPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-900/50 border border-amber-500/30 text-amber-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: The Heights
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            The Heights Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Preserving Houston's history. We provide specialized water extraction and drying for historic pier-and-beam homes in Greater Heights.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-amber-600 rounded-full hover:bg-amber-700">
                            <FiPhone className="mr-2" /> Emergency Dispatch: 77008
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Historic Home Preservation</h2>
                        <p>
                            Older homes in The Heights require careful attention. Our technicians are trained to handle <Link href="/residential-water-damage-restoration-houston" className="text-amber-700 font-bold hover:underline">hardwood floor salvage</Link> and crawlspace drying to preventing mold in pier-and-beam foundations.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/downtown-houston" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-amber-500 hover:text-amber-600 transition-colors">
                                    <FiMapPin /> Downtown
                                </Link>
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> Washington Ave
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
