import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiPhone, FiTarget, FiCheckSquare, FiAlertTriangle } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/mold-remediation-removal-houston" },
    title: "Mold Remediation & Removal Services | Houston Experts",
    description: "Expert mold remediation in Houston. We go beyond removal with antimicrobial treatments to prevent regrowth. IICRC-certified mold specialists.",
};

export default function MoldRemediation() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="relative bg-[#0B1120] py-20 text-center text-white">
                    <div className="absolute inset-0 z-0 opacity-20 bg-[url('/images/services/mold_remediation_removal.png')] bg-cover bg-center"></div>
                    <div className="relative z-10 max-w-4xl mx-auto px-4">
                        <div className="inline-block px-3 py-1 bg-green-900/50 border border-green-500/30 text-green-300 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                            Mold Specialists
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Mold Remediation & Removal Services
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Removal is not enough. We use advanced antimicrobial treatments to eliminate spores and prevent regrowth for good.
                        </p>
                        <a href="tel:13053998248" className="btn-primary flex items-center justify-center gap-2 mx-auto w-fit px-8 py-3 bg-green-600 hover:bg-green-700 rounded-full font-bold transition-all">
                            <FiPhone /> Call 24/7: +1 (305) 399-8248
                        </a>
                    </div>
                </section>

                <section className="py-16 px-4 max-w-5xl mx-auto">
                    <div className="prose prose-lg max-w-none text-gray-600">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Complete Mold Elimination Strategy</h2>
                        <p>
                            Visible mold is just the tip of the iceberg. Our specialized process focuses on identifying and eliminating the root cause—usually a hidden <Link href="/residential-water-damage-restoration-houston" className="text-blue-600 font-bold hover:underline">water source</Link> in your walls or attic.
                        </p>

                        <div className="grid md:grid-cols-2 gap-8 my-10">
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <h3 className="flex items-center gap-2 font-bold text-gray-900 text-xl mb-3">
                                    <FiTarget className="text-green-600" /> Containment Barriers
                                </h3>
                                <p className="text-sm">We seal off affected areas using plastic sheeting and negative air pressure to prevent <strong>spores</strong> from spreading to the rest of your property.</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <h3 className="flex items-center gap-2 font-bold text-gray-900 text-xl mb-3">
                                    <FiCheckSquare className="text-green-600" /> HEPA Filtration
                                </h3>
                                <p className="text-sm">Our industrial air scrubbers use <strong>HEPA filtration</strong> to capture 99.97% of airborne particles, ensuring safe breathing air during remediation.</p>
                            </div>
                        </div>

                        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-8">
                            <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                                <FiAlertTriangle className="text-blue-600" /> Certified Air Quality Testing
                            </h4>
                            <p>
                                We don't guess; we verify. Post-remediation <strong>air quality testing</strong> confirms that spore counts have returned to normal, safe levels before we consider the job done.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
