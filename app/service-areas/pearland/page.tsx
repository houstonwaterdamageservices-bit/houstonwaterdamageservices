import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiMapPin, FiPhone } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas/pearland" },
    title: "Pearland Water Damage Restoration | South Houston",
    description: "Expert water damage cleanup in Pearland, TX (77584). We provide 24/7 emergency extraction and drying for homes and businesses.",
};

export default function PearlandPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-slate-900 py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-fuchsia-900/50 border border-fuchsia-500/30 text-fuchsia-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiMapPin /> Service Area: Pearland
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Pearland Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            South Houston's reliable choice. We handle water emergencies in Pearland, ensuring your home is dry, safe, and mold-free.
                        </p>
                        <a href="tel:13053998248" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-fuchsia-600 rounded-full hover:bg-fuchsia-700">
                            <FiPhone className="mr-2" /> Emergency Dispatch: Pearland
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Rapid South Region Response</h2>
                        <p>
                            Located just south of the beltway, our Pearland team can reach Shadow Creek Ranch and Silverlake quickly. We offer comprehensive <Link href="/residential-water-damage-restoration-houston" className="text-fuchsia-600 font-bold hover:underline">Residential Restoration</Link> services.
                        </p>

                        <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 my-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Nearby Service Zones</h3>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/service-areas/sugar-land" className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-fuchsia-500 hover:text-fuchsia-600 transition-colors">
                                    <FiMapPin /> Sugar Land
                                </Link>
                                <span className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700">
                                    <FiMapPin /> Friendswood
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
