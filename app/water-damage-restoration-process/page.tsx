import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiSearch, FiDroplet, FiWind, FiHome, FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/water-damage-restoration-process" },
    title: "Water Damage Restoration Process | 4-Step Recovery Plan",
    description: "Learn about our transparent 4-step water damage restoration process: Inspection, Extraction, Drying, and Reconstruction. We restore your property fast.",
};

export default function ProcessPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-[#0B1120] py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Our 4-Step Water Damage Restoration Process
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            We don't cut corners. Our IICRC-certified process ensures every drop of moisture is removed and your property is returned to pre-loss condition.
                        </p>
                    </div>
                </section>

                <section className="py-20 px-4 max-w-5xl mx-auto">
                    <div className="space-y-16">
                        {/* Step 1 */}
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center shrink-0 text-3xl font-bold text-blue-600">1</div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <FiSearch className="text-blue-600" /> Free Inspection & Assessment
                                </h2>
                                <p className="text-gray-600 mb-4">
                                    We start with a comprehensive assessment using <strong>thermal imaging cameras</strong> and moisture meters to find hidden water behind walls and under floors. We provide a detailed scope of work and estimate immediately.
                                </p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center shrink-0 text-3xl font-bold text-blue-600">2</div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <FiDroplet className="text-blue-600" /> Water Extraction
                                </h2>
                                <p className="text-gray-600 mb-4">
                                    Speed is critical. We use powerful <strong>truck-mounted pumps</strong> and submersible units to remove standing water quickly, preventing secondary damage and mold growth.
                                </p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center shrink-0 text-3xl font-bold text-blue-600">3</div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <FiWind className="text-blue-600" /> Drying & Dehumidification
                                </h2>
                                <p className="text-gray-600 mb-4">
                                    We place industrial-grade air movers and dehumidifiers to draw out remaining moisture. We monitor <strong>daily moisture logs</strong> to verify drying progress until targets are met.
                                </p>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="flex flex-col md:flex-row gap-8 items-start">
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center shrink-0 text-3xl font-bold text-blue-600">4</div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <FiHome className="text-blue-600" /> Reconstruction
                                </h2>
                                <p className="text-gray-600 mb-4">
                                    The final step is restoration. From replacing drywall and installing new carpet to painting, we handle the entire <strong>reconstruction</strong> process to make it look like it never happened.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-20 text-center bg-gray-50 p-10 rounded-2xl border border-gray-100">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Worried About Insurance?</h3>
                        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                            We work directly with all major insurance carriers to streamline your claim.
                        </p>
                        <Link href="/faq" className="inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all bg-blue-600 rounded-full hover:bg-blue-700">
                            See how we handle insurance claims <FiCheckCircle className="ml-2" />
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
