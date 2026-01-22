import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/sugar-land" },
    title: "Sugar Land Water Damage Restoration | Fort Bend Experts",
    description: "Fast water cleanup in Sugar Land (77479). Protecting Sweetwater, First Colony, and Telfair homes from pipe bursts and storm damage.",
};

export default function SugarLandPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-900/50 border border-rose-500/30 text-rose-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Sugar Land
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Sugar Land Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Serving Fort Bend County with pride. We provide 24/7 emergency water extraction for Sugar Land's premier communities.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-rose-600 rounded-full hover:bg-rose-700">
                            <FiPhone className="mr-2" /> Emergency Dispatch: Sugar Land
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Suburban Home Protection</h2>
                        <p>
                            From First Colony to New Territory, we protect your family home. Our technicians are experts in handling <Link href="/residential-water-damage-restoration-houston" className="text-rose-600 font-bold hover:underline">residential water emergencies</Link> and insurance claim documentation.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/katy-restoration" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-rose-500 hover:text-rose-600 transition-colors">
                                    <FiMapPin /> Katy
                                </Link>
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> Missouri City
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
