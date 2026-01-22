import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/cypress" },
    title: "Cypress Water Damage Restoration | Northwest Houston",
    description: "Professional water damage cleanup in Cypress, TX (77433). Serving Bridgeland, Towne Lake, and Fairfield with 60-minute emergency response.",
};

export default function CypressPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-lime-900/50 border border-lime-500/30 text-lime-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Cypress
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Cypress Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Rapid response for Northwest Houston's growing communities. We handle everything from appliance leaks to major storm flooding in Cypress.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-lime-600 rounded-full hover:bg-lime-700">
                            <FiPhone className="mr-2" /> Emergency Dispatch: Cypress
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Community Focused Recovery</h2>
                        <p>
                            Our technicians live and work in the area. We understand the specific needs of Cypress master-planned communities and offer full <Link href="/residential-water-damage-restoration-houston" className="text-lime-600 font-bold hover:underline">Residential Services</Link> including mold remediation.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/katy-restoration" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-lime-500 hover:text-lime-600 transition-colors">
                                    <FiMapPin /> Katy
                                </Link>
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> Tomball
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
