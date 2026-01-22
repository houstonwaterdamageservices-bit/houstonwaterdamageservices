import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import Link from "next/link";
import { FiPhone, FiCheckCircle, FiHome, FiShield } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/residential-water-damage-restoration-houston" },
    title: "Residential Water Damage Restoration Service | Houston Experts",
    description: "Protect your home with our Residential Water Damage Restoration Services in Houston. We handle flooded basements, attics, and drywall repair. 60-min arrival.",
};

export default function ResidentialWaterDamage() {
    return (
        <>
            <Header />
            <main className="bg-white">
                {/* Hero Section */}
                <section className="relative bg-[#0B1120] py-24 sm:py-32 text-center text-white overflow-hidden">
                    <div className="absolute inset-0 z-0 opacity-20 bg-[url('/images/hero-2.png')] bg-cover bg-center"></div>
                    <div className="relative z-10 max-w-4xl mx-auto px-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-900/50 border border-green-500/30 text-green-300 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                            <FiHome /> Residential Services
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                            Residential Water Damage Restoration Services
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                            Protect your family and home value. We remove water and prevent mold in attics, basements, and living spaces.
                        </p>
                        <a
                            href="tel:13053998248"
                            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all bg-green-600 rounded-full hover:bg-green-700 shadow-lg"
                        >
                            <FiPhone className="mr-3" /> Call 24/7: +1 (305) 399-8248
                        </a>
                    </div>
                </section>

                {/* Main Content */}
                <section className="py-20 px-4 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">
                            Restoring Your Home & Peace of Mind
                        </h2>
                        <p className="text-lg text-gray-600 mb-6">
                            Your home is your sanctuary. When water strikes, you need a team that cares. Our **residential water damage restoration** experts act fast to save your property, ensuring a safe environment for your family.
                        </p>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-start gap-3">
                                <FiCheckCircle className="text-green-600 text-xl mt-1" />
                                <div>
                                    <strong className="block text-gray-900">Drywall & Flooring</strong>
                                    <span className="text-gray-600">Expert drying for hardwood floors and surgical drywall replacement.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <FiCheckCircle className="text-green-600 text-xl mt-1" />
                                <div>
                                    <strong className="block text-gray-900">Attic & Basement</strong>
                                    <span className="text-gray-600">Specialized extraction for hard-to-reach areas and crawlspaces.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <FiCheckCircle className="text-green-600 text-xl mt-1" />
                                <div>
                                    <strong className="block text-gray-900">Furniture Protection</strong>
                                    <span className="text-gray-600">We carefully move and protect your belongings during the process.</span>
                                </div>
                            </li>
                        </ul>
                        <p className="text-gray-600">
                            Don't risk your health. We also provide comprehensive{" "}
                            <Link href="/mold-removal-houston" className="text-green-600 font-bold hover:underline">
                                mold remediation
                            </Link>{" "}
                            to ensure hidden moisture doesn't turn into a toxic problem.
                        </p>
                    </div>
                    <div className="relative h-[500px] bg-gray-100 rounded-2xl overflow-hidden shadow-xl">
                        {/* Placeholder for residential specific image */}
                        <div className="absolute inset-0">
                            <img
                                src="/images/residential-restoration.png"
                                alt="Residential Water Damage Restoration in Houston"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
