import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/missouri-city" },
    title: "Missouri City Water Damage Restoration | Fort Bend Co.",
    description: "Rapid water cleanup for Missouri City (77459). Addressing Oyster Creek flooding, foundation subsidence, and storm damage.",
};

export default function MissouriCityPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-900/50 border border-indigo-500/30 text-indigo-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Missouri City
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Missouri City Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Serving the "Show Me City". Expert water extraction and drying for homes near Oyster Creek and Sienna Plantation.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-indigo-600 rounded-full hover:bg-indigo-700">
                            <FiPhone className="mr-2" /> 24/7 Emergency Response
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Local Flood Considerations</h2>
                        <p>
                            Missouri City's flat terrain and proximity to <Link href="/storm-flood-damage-repair-houston" className="text-indigo-700 font-bold hover:underline">Oyster Creek</Link> create specific flood challenges. We also specialize in addressing moisture issues related to foundation shifts (subsidence).
                        </p>

                        <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 my-8">
                            <h3 className="text-xl font-bold text-indigo-900 mb-2">Sienna & Lake Olympia Coverage</h3>
                            <p className="text-indigo-800">
                                We have dedicated teams ready to deploy to 77459 and 77545, offering priority response for master-planned communities.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/sugar-land" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-indigo-500 hover:text-indigo-600 transition-colors">
                                    <FiMapPin /> Sugar Land
                                </Link>
                                <Link href="/service-areas/pearland" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-indigo-500 hover:text-indigo-600 transition-colors">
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
