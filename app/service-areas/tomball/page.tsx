import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/tomball" },
    title: "Tomball Water Damage Restoration | Northwest Harris Co.",
    description: "Reliable water damage cleanup in Tomball (77375). We handle Willow Creek flooding and residential pipe leaks with care.",
};

export default function TomballPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-900/50 border border-teal-500/30 text-teal-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Tomball
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Tomball Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Hometown service with modern technology. We protect Tomball homes from water damage caused by plumbing failures and severe weather.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-teal-600 rounded-full hover:bg-teal-700">
                            <FiPhone className="mr-2" /> 24/7 Tomball Dispatch
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Creek & Drainage Experts</h2>
                        <p>
                            Tomball's proximity to Willow Creek requires vigilance. Our technicians are trained to handle rapid water extraction and <Link href="/mold-remediation-removal-houston" className="text-teal-700 font-bold hover:underline">mold prevention</Link> to keep your home safe and dry.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/cypress" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-teal-500 hover:text-teal-600 transition-colors">
                                    <FiMapPin /> Cypress
                                </Link>
                                <Link href="/service-areas/the-woodlands" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-teal-500 hover:text-teal-600 transition-colors">
                                    <FiMapPin /> The Woodlands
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
