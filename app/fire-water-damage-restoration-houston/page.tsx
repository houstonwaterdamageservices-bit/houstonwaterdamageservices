import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiPhone, FiWind, FiDroplet, FiLayers } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/fire-water-damage-restoration-houston" },
    title: "Fire & Water Damage Restoration | Houston Recovery Team",
    description: "After the fire, the water remains. We specialize in combined fire and water damage restoration, handling soot, smoke odor, and water extraction.",
};

export default function FireWaterDamage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="relative bg-[#0B1120] py-20 text-center text-white">
                    <div className="absolute inset-0 z-0 opacity-20 bg-[url('/images/services/fire_water_restoration.png')] bg-cover bg-center"></div>
                    <div className="relative z-10 max-w-4xl mx-auto px-4">
                        <div className="inline-block px-3 py-1 bg-orange-900/50 border border-orange-500/30 text-orange-300 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                            Dual Restoration
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Fire & Water Damage Restoration
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Extinguishing the fire causes water damage. We fix both by extracting water and removing smoke damage simultaneously.
                        </p>
                        <a href="tel:13053998248" className="btn-primary flex items-center justify-center gap-2 mx-auto w-fit px-8 py-3 bg-orange-600 hover:bg-orange-700 rounded-full font-bold transition-all">
                            <FiPhone /> Call 24/7: +1 (305) 399-8248
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Comprehensive Fire Recovery</h2>
                        <p>
                            Firefighters save your structure, but gallons of water are left behind. Successful <Link href="/residential-water-damage-restoration-houston" className="text-orange-600 font-bold hover:underline">Residential Restoration</Link> requires addressing humidity and chemicals immediately to preserve <strong>structural integrity</strong>.
                        </p>

                        <div className="grid md:grid-cols-3 gap-6 my-10">
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <FiDroplet className="text-4xl text-blue-500 mb-4" />
                                <h3 className="font-bold text-gray-900 text-lg mb-2">Water Extraction</h3>
                                <p className="text-sm">Immediate removal of standing water from firefighting efforts to prevent mold.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <FiWind className="text-4xl text-gray-500 mb-4" />
                                <h3 className="font-bold text-gray-900 text-lg mb-2">Smoke & Deodorization</h3>
                                <p className="text-sm">Advanced ozone treatments for <strong>smoke odor deodorization</strong> and air scrubbing.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <FiLayers className="text-4xl text-orange-500 mb-4" />
                                <h3 className="font-bold text-gray-900 text-lg mb-2">Soot Removal</h3>
                                <p className="text-sm">Meticulous cleaning of acidic <strong>soot removal</strong> from surfaces to prevent etching.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
