import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/humble" },
    title: "Humble Water Damage Restoration | Lake Houston Area",
    description: "Fast water cleanup for Humble (77338). Serving the Lake Houston area and communities near IAH with 24/7 restoration.",
};

export default function HumblePage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-900/50 border border-sky-500/30 text-sky-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Humble
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Humble Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Serving the Lake Houston community. We provide rapid restoration for homes and businesses in Humble and Atascocita.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-sky-600 rounded-full hover:bg-sky-700">
                            <FiPhone className="mr-2" /> 24/7 Humble Dispatch
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Lake Houston Response</h2>
                        <p>
                            From storm damage near the San Jacinto River to commercial water damage near IAH airport, our team is equipped. We offer full <Link href="/residential-water-damage-restoration-houston" className="text-sky-700 font-bold hover:underline">residential services</Link> including carpet drying and drywall replacement.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/kingwood" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-sky-500 hover:text-sky-600 transition-colors">
                                    <FiMapPin /> Kingwood
                                </Link>
                                <Link href="/service-areas/spring" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-sky-500 hover:text-sky-600 transition-colors">
                                    <FiMapPin /> Spring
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
