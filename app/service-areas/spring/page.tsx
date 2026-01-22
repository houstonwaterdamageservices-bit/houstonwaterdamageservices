import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/spring" },
    title: "Spring Water Damage Restoration | North Houston Experts",
    description: "24/7 water damage cleanup for Spring, TX (77379). Serving The Woodlands, Klein, and Champion Forest areas with rapid response.",
};

export default function SpringPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-900/50 border border-emerald-500/30 text-emerald-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Spring
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Spring Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            North Houston's trusted restoration partner. From pipe bursts in winter to summer storm cleanup, we are ready to serve Spring and The Woodlands.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-emerald-600 rounded-full hover:bg-emerald-700">
                            <FiPhone className="mr-2" /> Emergency Dispatch: Spring
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">North Houston Specialists</h2>
                        <p>
                            We provide comprehensive <Link href="/residential-water-damage-restoration-houston" className="text-emerald-600 font-bold hover:underline">Residential Restoration</Link> for families in Spring. Our trucks are stocked and ready to deploy to 77379, 77380, and surrounding zip codes.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/cypress" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-emerald-500 hover:text-emerald-600 transition-colors">
                                    <FiMapPin /> Cypress
                                </Link>
                                <Link href="/service-areas/kingwood" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-emerald-500 hover:text-emerald-600 transition-colors">
                                    <FiMapPin /> Kingwood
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
