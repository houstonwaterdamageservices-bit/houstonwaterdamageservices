import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { FiAward, FiShield, FiMap } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/about/houston-restoration-experts" },
    title: "Houston Restoration Experts | Licensed & IICRC Certified Team",
    description: "We are a locally owned, IICRC-certified team in Houston. Not a franchise. 24/7 water damage restoration experts serving your community.",
};

export default function AboutPage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                <section className="bg-[#0B1120] py-20 text-center text-white">
                    <div className="max-w-4xl mx-auto px-4">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            About Our Certified Restoration Experts
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            We are not a franchise hotline. We are local Houstonians dedicated to helping our neighbors recover from disaster.
                        </p>
                    </div>
                </section>

                <section className="py-20 px-4 max-w-4xl mx-auto">
                    <div className="prose prose-lg text-gray-600 mb-12">
                        <h2 className="text-3xl font-bold text-gray-900">Why Choose Local?</h2>
                        <p>
                            When you call a national hotline, you're just a number. When you call us, you're speaking to a local expert who knows Houston's unique infrastructure, flood zones, and building codes. We treat every home as if it were our own.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                            <FiAward className="text-5xl text-blue-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">IICRC Certified</h3>
                            <p className="text-sm text-gray-600">Our technicians hold the highest industry certifications for Water Damage Restoration (WRT) and Applied Structural Drying (ASD).</p>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                            <FiMap className="text-5xl text-blue-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Locally Owned</h3>
                            <p className="text-sm text-gray-600">Born and raised in Houston. We understand the specific challenges of our climate and clay soil.</p>
                        </div>
                        <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                            <FiShield className="text-5xl text-blue-600 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Licensed & Insured</h3>
                            <p className="text-sm text-gray-600">We carry comprehensive liability and workers' compensation insurance for your peace of mind.</p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
