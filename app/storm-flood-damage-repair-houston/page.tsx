import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiPhone, FiCloudRain, FiAlertCircle, FiTool } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/storm-flood-damage-repair-houston" },
    title: "Storm & Flood Damage Repair | Houston Hurricane Relief",
    description: "Houston floods are unique. We specialize in storm damage repair, bayou overflow cleanup, and hurricane disaster recovery.",
};

export default function StormDamage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="relative bg-[#0B1120] py-20 text-center text-white">
                    <div className="absolute inset-0 z-0 opacity-20 bg-[url('/images/services/storm_flood_restoration.png')] bg-cover bg-center"></div>
                    <div className="relative z-10 max-w-4xl mx-auto px-4">
                        <div className="inline-block px-3 py-1 bg-cyan-900/50 border border-cyan-500/30 text-cyan-300 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                            Disaster Response
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Storm & Flood Damage Repair
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Houston floods are unique. We are equipped to handle bayou overflows, hurricane cleanup, and sudden flash floods.
                        </p>
                        <a href="tel:13053998248" className="btn-primary flex items-center justify-center gap-2 mx-auto w-fit px-8 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-full font-bold transition-all">
                            <FiPhone /> Call 24/7: +1 (305) 399-8248
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Local Flood Expertise</h2>
                        <p>
                            Living in Houston means dealing with unpredictable weather. Whether it's <strong>flash flooding</strong> from a summer storm or main-line <strong>bayou overflow</strong>, our <Link href="/residential-water-damage-restoration-houston" className="text-cyan-600 font-bold hover:underline">Residential Response Team</Link> is pre-positioned for rapid deployment.
                        </p>

                        <div className="grid md:grid-cols-2 gap-8 my-10">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center shrink-0">
                                    <FiCloudRain className="text-cyan-600 text-xl" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">Contaminated Water</h3>
                                    <p className="text-sm">Floodwater often carries sewage and chemicals. We treat all floodwater as potentially <strong>contaminated water</strong> and sanitize accordingly.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center shrink-0">
                                    <FiAlertCircle className="text-cyan-600 text-xl" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">Sump Pump Failure</h3>
                                    <p className="text-sm">We provide emergency extraction for basements affected by <strong>sump pump failure</strong> during power outages.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex items-center gap-4">
                            <FiTool className="text-4xl text-gray-400" />
                            <div>
                                <h4 className="font-bold text-gray-900 text-lg">Debris Removal</h4>
                                <p className="text-sm m-0">We handle the heavy lifting, including storm <strong>debris removal</strong> and disposal of damaged household items.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
