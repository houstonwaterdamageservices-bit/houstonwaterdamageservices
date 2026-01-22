import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { FiCheckCircle, FiShield, FiUsers, FiAward, FiClock, FiHeart } from "react-icons/fi";
import Image from "next/image";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/about" },
    title: "About Us | Houston Water Damage Services",
    description: "Learn about Houston Water Damage Services - your trusted local restoration company. Licensed, insured, and dedicated to serving Houston with 24/7 emergency response.",
    keywords: ["Houston restoration company", "water damage experts Houston", "local restoration services"],
};

export default function AboutPage() {
    const values = [
        {
            icon: <FiClock className="text-4xl text-primary-600 mb-4" />,
            title: "24/7 Availability",
            description: "We're always ready to respond to your emergency, day or night, weekends and holidays."
        },
        {
            icon: <FiShield className="text-4xl text-primary-600 mb-4" />,
            title: "Licensed & Insured",
            description: "Fully licensed, bonded, and insured for your protection and peace of mind."
        },
        {
            icon: <FiUsers className="text-4xl text-primary-600 mb-4" />,
            title: "Local Experts",
            description: "Houston-based team with deep knowledge of local building codes and insurance requirements."
        },
        {
            icon: <FiAward className="text-4xl text-primary-600 mb-4" />,
            title: "Certified Technicians",
            description: "Our team is trained and certified in the latest restoration techniques and safety protocols."
        },
        {
            icon: <FiCheckCircle className="text-4xl text-primary-600 mb-4" />,
            title: "Quality Guaranteed",
            description: "We stand behind our work with comprehensive warranties and satisfaction guarantees."
        },
        {
            icon: <FiHeart className="text-4xl text-primary-600 mb-4" />,
            title: "Customer First",
            description: "Your satisfaction and safety are our top priorities in every job we undertake."
        }
    ];

    return (
        <>
            <Header />

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-50 via-white to-blue-50 pt-32 pb-16 sm:pt-36 sm:pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-900 leading-tight mb-6">
                            About Houston Water Damage Services
                        </h1>
                        <p className="text-xl text-gray-700 leading-relaxed">
                            Your trusted partner for emergency restoration services in Houston, Texas
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-16 sm:py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-8">Our Story</h2>

                    <div className="prose prose-lg max-w-none">
                        <p className="text-gray-700 leading-relaxed mb-6">
                            Houston Water Damage Services was founded with a simple mission: to provide fast, professional, and compassionate restoration services to our Houston community when they need it most. We understand that water damage, fire damage, and other emergencies are stressful experiences, and we're here to make the restoration process as smooth as possible.
                        </p>

                        <p className="text-gray-700 leading-relaxed mb-6">
                            As a locally-owned and operated company, we have deep roots in the Houston area. We're not just service providers—we're your neighbors. We understand Houston's unique challenges, from hurricane season to our humid climate that can accelerate mold growth. This local knowledge allows us to provide better, faster service tailored to our community's specific needs.
                        </p>

                        <p className="text-gray-700 leading-relaxed">
                            Our team of certified technicians uses the latest equipment and proven techniques to restore your property quickly and effectively. We work directly with insurance companies to streamline the claims process, and we're available 24/7 because we know emergencies don't wait for business hours.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-16 sm:py-20 bg-neutral-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-4">
                            Our Values
                        </h2>
                        <p className="text-xl text-gray-600">
                            What sets us apart and drives everything we do
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow text-center"
                            >
                                <div className="flex justify-center">{value.icon}</div>
                                <h3 className="text-xl font-bold text-primary-900 mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Overview */}
            <section className="py-16 sm:py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-8 text-center">
                        What We Do
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-primary-50 p-6 rounded-lg border border-primary-100">
                            <h3 className="text-xl font-bold text-primary-900 mb-3">Emergency Services</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-2 flex-shrink-0" />
                                    <span>24/7 Emergency Restoration</span>
                                </li>
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-2 flex-shrink-0" />
                                    <span>Water Damage Restoration</span>
                                </li>
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-2 flex-shrink-0" />
                                    <span>Fire Damage Restoration</span>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-primary-50 p-6 rounded-lg border border-primary-100">
                            <h3 className="text-xl font-bold text-primary-900 mb-3">Specialized Services</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-2 flex-shrink-0" />
                                    <span>Mold Removal & Remediation</span>
                                </li>
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-2 flex-shrink-0" />
                                    <span>Sewage Cleanup</span>
                                </li>
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-2 flex-shrink-0" />
                                    <span>Storm Damage Restoration</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 sm:py-20 bg-gradient-to-br from-primary-600 to-blue-700">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                        Ready to Restore Your Property?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8">
                        Contact us today for fast, professional restoration services
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="tel:13053998248"
                            className="inline-flex items-center justify-center bg-accent-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent-700 transition-all shadow-lg"
                        >
                            Call +1 (305) 399-8248
                        </a>
                        <a
                            href="/contact"
                            className="inline-flex items-center justify-center bg-white text-primary-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-lg"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
