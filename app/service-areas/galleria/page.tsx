import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/galleria" },
    title: "Galleria Water Damage Restoration | Commercial & Condo Experts",
    description: "Uptown Houston water damage cleanup (77056). Serving high-rise condos, retail spaces, and offices with discreet, professional restoration.",
};

export default function GalleriaPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-900/50 border border-violet-500/30 text-violet-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Galleria / Uptown
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Galleria Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Discreet, high-speed restoration for Houston's premier shopping and business district. We handle luxury condos and commercial retail spaces.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-violet-600 rounded-full hover:bg-violet-700">
                            <FiPhone className="mr-2" /> Commercial Dispatch: 77056
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Vertical Living Specialists</h2>
                        <p>
                            Water damage in a high-rise affects multiple units. Our team coordinates with building management to contain leaks and minimize liability. We provide full <Link href="/commercial-water-damage-restoration-houston" className="text-violet-600 font-bold hover:underline">Commercial Restoration</Link> services for offices and retail.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/memorial" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-violet-500 hover:text-violet-600 transition-colors">
                                    <FiMapPin /> Memorial
                                </Link>
                                <Link href="/service-areas/bellaire" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-violet-500 hover:text-violet-600 transition-colors">
                                    <FiMapPin /> Bellaire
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
