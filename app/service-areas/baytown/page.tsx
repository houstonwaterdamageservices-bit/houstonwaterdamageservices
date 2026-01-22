import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone, FiAlertTriangle } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/baytown" },
    title: "Baytown Water Damage Restoration | Industrial & Residential",
    description: "Industrial-grade cleanup for Baytown (77520). Handling Cedar Bayou flooding, chemical plant risks, and coastal storm remediation.",
};

export default function BaytownPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-600/20 border border-amber-600/50 text-amber-500 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiAlertTriangle /> Industrial Zone Response
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Baytown Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Serving the industrial heartland. Expert remediation for floodwaters near Cedar Bayou, handling both residential homes and industrial facilities.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-amber-600 rounded-full hover:bg-amber-700">
                            <FiPhone className="mr-2" /> 24/7 Baytown Dispatch
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Coastal & Industrial Hazards</h2>
                        <p>
                            Baytown faces unique risks from both coastal storm surges and industrial proximity. Our technicians are trained in hazardous protocol awareness. We monitor <Link href="/storm-flood-damage-repair-houston" className="text-amber-700 font-bold hover:underline">Cedar Bayou</Link> levels to anticipate flooding events that can impact local neighborhoods.
                        </p>

                        <div className="grid md:grid-cols-2 gap-6 my-8">
                            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <h3 className="text-lg font-bold text-gray-900 mb-2">Residential Protection</h3>
                                <p className="text-sm text-gray-600">
                                    Protecting families in Lakewood, Wooster, and surrounding areas from mold and storm damage.
                                </p>
                            </div>
                            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <h3 className="text-lg font-bold text-gray-900 mb-2">Industrial Support</h3>
                                <p className="text-sm text-gray-600">
                                    Capacity to handle large-scale drying for offices and warehouses supporting the petrochemical industry.
                                </p>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/pasadena" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-amber-500 hover:text-amber-600 transition-colors">
                                    <FiMapPin /> Pasadena
                                </Link>
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> La Porte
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
