import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/league-city" },
    title: "League City Water Damage Restoration | Coastal Response",
    description: "League City water damage cleanup (77573). We handle Clear Creek flooding and coastal storm surges with rapid emergency response.",
};

export default function LeagueCityPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-900/50 border border-cyan-500/30 text-cyan-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: League City
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            League City Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Rapid response for the Bay Area. We are equipped to handle coastal weather events and Clear Creek flooding in League City.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-cyan-600 rounded-full hover:bg-cyan-700">
                            <FiPhone className="mr-2" /> 24/7 Bay Area Dispatch
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Coastal & Creek Flooding</h2>
                        <p>
                            League City's position near Clear Lake and Clear Creek exposes it to unique water risks. Our <Link href="/storm-flood-damage-repair-houston" className="text-cyan-700 font-bold hover:underline">Storm Recovery Teams</Link> are specifically trained for salt-air and brackish water environments.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> Friendswood
                                </span>
                                <Link href="/service-areas/pearland" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-cyan-500 hover:text-cyan-600 transition-colors">
                                    <FiMapPin /> Pearland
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
