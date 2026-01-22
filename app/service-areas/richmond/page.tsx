import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/richmond" },
    title: "Richmond Water Damage Restoration | Brazos River Response",
    description: "Emergency water damage services for Richmond (77406). Monitoring Brazos River flood levels and protecting Pecan Grove homes.",
};

export default function RichmondPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-900/50 border border-blue-500/30 text-blue-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Richmond
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Richmond Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Trusted by Fort Bend families. We monitor the Brazos River to provide rapid flood response for Richmond and Pecan Grove.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-blue-600 rounded-full hover:bg-blue-700">
                            <FiPhone className="mr-2" /> 24/7 Emergency Dispatch
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">River Flood Experts</h2>
                        <p>
                            Richmond's history with the Brazos River defines our response strategy. We use high-capacity pumps suited for major <Link href="/storm-flood-damage-repair-houston" className="text-blue-700 font-bold hover:underline">river flooding events</Link>. We are also experts in mold remediation for historic properties in downtown Richmond.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/sugar-land" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-colors">
                                    <FiMapPin /> Sugar Land
                                </Link>
                                <Link href="/service-areas/katy-restoration" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-colors">
                                    <FiMapPin /> Katy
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
