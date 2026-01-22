import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiPhone, FiAlertOctagon, FiShield, FiTrash2 } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/sewage-backup-cleanup-houston" },
    title: "Emergency Sewage Backup Cleanup | Houston Biohazard Experts",
    description: "Dangerous sewage backup? We provide 24/7 sewage cleanup in Houston. We remove black water, sanitize, and decontaminate your property safely.",
};

export default function SewageCleanup() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="relative bg-[#0B1120] py-20 text-center text-white">
                    <div className="absolute inset-0 z-0 opacity-20 bg-[url('/images/services/sewage_backup_cleanup.png')] bg-cover bg-center"></div>
                    <div className="relative z-10 max-w-4xl mx-auto px-4">
                        <div className="inline-block px-3 py-1 bg-red-900/50 border border-red-500/30 text-red-300 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                            Biohazard Hazard
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Emergency Sewage Backup Cleanup
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Biohazard safety first. We remove dangerous waste, deep clean, and sanitize your property to protect your health.
                        </p>
                        <a href="tel:13053998248" className="btn-primary flex items-center justify-center gap-2 mx-auto w-fit px-8 py-3 bg-red-600 hover:bg-red-700 rounded-full font-bold transition-all">
                            <FiPhone /> Call 24/7: +1 (305) 399-8248
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-10">
                            <strong className="block text-red-700 text-lg mb-2">WARNING: Do Not Attempt Clean Up Yourself</strong>
                            <p className="m-0 text-sm">
                                <strong>Black water</strong> from a <strong>sewer line backup</strong> contains viruses, bacteria, and other pathogens. It requires professional <strong>PPE</strong> and specialized handling.
                            </p>
                        </div>

                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Professional Cleanup & Decontamination</h2>
                        <p>
                            From residential toilet overflows to large-scale backups in <Link href="/commercial-water-damage-restoration-houston" className="text-blue-600 font-bold hover:underline">commercial bathrooms</Link>, we handle the dirty work so you don't have to.
                        </p>

                        <div className="grid md:grid-cols-2 gap-8 my-10">
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <h3 className="flex items-center gap-2 font-bold text-gray-900 text-xl mb-3">
                                    <FiTrash2 className="text-red-600" /> Waste Removal
                                </h3>
                                <p className="text-sm">We safely extract sewage and remove affected materials like carpet pads and drywall that cannot be saved.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <h3 className="flex items-center gap-2 font-bold text-gray-900 text-xl mb-3">
                                    <FiShield className="text-red-600" /> Sanitization
                                </h3>
                                <p className="text-sm">We use hospital-grade disinfectants for full <strong>decontamination</strong>, ensuring the area is safe for occupants.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
