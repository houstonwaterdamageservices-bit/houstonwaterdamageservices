import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/kingwood" },
    title: "Kingwood Water Damage Restoration | The Livable Forest",
    description: "Flood recovery for Kingwood (77339). We specialize in San Jacinto River flood response and storm damage repair for the Livable Forest.",
};

export default function KingwoodPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-900/50 border border-emerald-500/30 text-emerald-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Kingwood
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Kingwood Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Protecting the Livable Forest. Our team is experienced in handling San Jacinto River flooding and storm damage cleanup in Kingwood.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-emerald-600 rounded-full hover:bg-emerald-700">
                            <FiPhone className="mr-2" /> Emergency Dispatch: Kingwood
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Forest & Flood Specialists</h2>
                        <p>
                            Kingwood's unique environment requires tailored care. We provide expert <Link href="/storm-flood-damage-repair-houston" className="text-emerald-600 font-bold hover:underline">Flood Damage Repair</Link> to handle mud, debris, and water extraction after major storms.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/spring" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-emerald-500 hover:text-emerald-600 transition-colors">
                                    <FiMapPin /> Spring
                                </Link>
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> Humble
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
