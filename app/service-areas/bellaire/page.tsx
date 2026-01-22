import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/bellaire" },
    title: "Bellaire Water Damage Restoration | Residential Specialists",
    description: "Local water damage cleanup in Bellaire, TX (77401). We arrive in 60 minutes to extract water and prevent mold in your home.",
};

export default function BellairePage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-900/50 border border-indigo-500/30 text-indigo-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Bellaire
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Bellaire Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Serving the City of Bellaire with rapid emergency water extraction. We understand local building requirements and provide white-glove service.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-indigo-600 rounded-full hover:bg-indigo-700">
                            <FiPhone className="mr-2" /> Emergency Dispatch: 77401
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Protecting Your Home</h2>
                        <p>
                            From pipe leaks to storm runoff, our technicians are certified to handle <Link href="/residential-water-damage-restoration-houston" className="text-indigo-600 font-bold hover:underline">residential water damage</Link> efficiently, ensuring your family's safety and minimizing displacement.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/meyerland" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-indigo-500 hover:text-indigo-600 transition-colors">
                                    <FiMapPin /> Meyerland
                                </Link>
                                <Link href="/service-areas/galleria" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-indigo-500 hover:text-indigo-600 transition-colors">
                                    <FiMapPin /> Galleria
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
