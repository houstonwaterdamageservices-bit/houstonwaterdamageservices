import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    title: "Montrose Water Damage Restoration | Historic Home Experts",
    description: "Specialized water damage restoration for Montrose (77006). Experts in pier-and-beam drying, historic preservation, and Montrose Blvd flood cleanup.",
};

export default function MontrosePage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-900/50 border border-amber-500/30 text-amber-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Montrose
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Montrose Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Preserving the heart of Houston. We specialize in drying pier-and-beam foundations and restoring historic bungalows in the 77006 area.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-amber-600 rounded-full hover:bg-amber-700">
                            <FiPhone className="mr-2" /> Historic Home Dispatch
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Preserving Historic Integrity</h2>
                        <p>
                            Montrose's unique architecture requires a delicate touch. Our technicians are trained to handle water damage in older homes, carefully drying original hardwood floors and preventing <Link href="/mold-remediation-removal-houston" className="text-amber-700 font-bold hover:underline">mold growth</Link> in crawlspaces.
                        </p>

                        <div className="bg-amber-50 border-l-4 border-amber-500 p-6 my-8">
                            <h3 className="text-xl font-bold text-amber-900 mb-2">Street Flooding Awareness</h3>
                            <p className="text-amber-800">
                                Areas near Montrose Blvd and Westheimer are prone to rapid street flooding. We have rapid-response trucks capable of navigating high water to reach your property quickly.
                            </p>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/downtown-houston" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-amber-500 hover:text-amber-600 transition-colors">
                                    <FiMapPin /> Downtown
                                </Link>
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> River Oaks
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
