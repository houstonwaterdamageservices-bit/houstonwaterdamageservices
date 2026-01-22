import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/downtown-houston" },
    title: "Downtown Houston Water Damage Restoration | Commercial Experts",
    description: "Rapid water damage response for Downtown Houston high-rises, offices, and condos. We serve the 77002 area with 60-minute arrival times.",
};

export default function DowntownPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-900/50 border border-blue-500/30 text-blue-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: 77002
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Downtown Houston Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Specialized commercial and high-rise restoration for Downtown businesses. We minimize downtime and handle complex insurance claims.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-blue-600 rounded-full hover:bg-blue-700">
                            <FiPhone className="mr-2" /> Emergency Dispatch: Downtown
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Commercial Response Team</h2>
                        <p>
                            Operating in the heart of the city requires a unique approach. Our team is equipped for high-rise logistics, restricted access, and after-hours deployment to serve our <Link href="/commercial-water-damage-restoration-houston" className="text-blue-600 font-bold hover:underline">Commercial Clients</Link> effectively.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Serving Nearby Neighborhoods</h3>
                            <p className="text-gray-600 mb-6">
                                Our Downtown team also covers immediate surrounding areas to ensuring rapid response across the inner loop.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link href="#" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-colors">
                                    <FiMapPin /> The Heights
                                </Link>
                                <Link href="#" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-colors">
                                    <FiMapPin /> Montrose
                                </Link>
                                <Link href="#" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-colors">
                                    <FiMapPin /> Midtown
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
