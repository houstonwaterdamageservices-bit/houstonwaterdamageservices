import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/west-university" },
    title: "West University Water Damage Restoration | Neighborhood Experts",
    description: "West U water damage cleanup (77005). We specialize in restoring older homes and managing Poor Farm Ditch drainage issues.",
};

export default function WestUniversityPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 border border-slate-600 text-slate-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: West University Place
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            West University Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Neighborhood focused. We understand the specific drainage challenges of West U and provide swift, respectful service for your home.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-slate-700 rounded-full hover:bg-slate-600">
                            <FiPhone className="mr-2" /> West U Dispatch
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Drainage & Infrastructure</h2>
                        <p>
                            "The Neighborhood City" has unique drainage characteristics, including the "Poor Farm Ditch". We are experts at creating custom drying plans for <Link href="/residential-water-damage-restoration-houston" className="text-slate-900 font-bold hover:underline">West U homes</Link>, preserving hardwood floors and minimizing intrusion.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/bellaire" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-slate-500 hover:text-slate-800 transition-colors">
                                    <FiMapPin /> Bellaire
                                </Link>
                                <Link href="/service-areas/medical-center" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-slate-500 hover:text-slate-800 transition-colors">
                                    <FiMapPin /> Medical Center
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
