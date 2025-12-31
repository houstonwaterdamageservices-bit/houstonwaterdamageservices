import { FiDroplet, FiWind, FiTool, FiShield } from "react-icons/fi";

export default function QuickIntro() {
    return (
        <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="prose prose-lg max-w-none mb-10">
                        <p className="text-gray-700 leading-relaxed mb-6">
                            Water damage can happen at any time—from burst pipes and flooding to storm damage and sewage backups. Our Houston water damage cleanup experts are available 24/7 to respond immediately, minimize damage, and begin the restoration process right away.
                        </p>
                        <p className="text-gray-700 leading-relaxed mb-6">
                            With years of experience serving Houston homeowners and businesses, we provide comprehensive Houston water damage repair services using advanced moisture detection equipment, industrial-grade dehumidifiers, and proven drying techniques to restore your property to pre-loss condition.
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                            From initial water extraction to final repairs, our certified technicians handle every step of the restoration process with professionalism, transparency, and care for your property.
                        </p>
                    </div>

                    {/* Service Highlights */}
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="flex items-start space-x-4 p-6 bg-blue-50 rounded-lg border border-blue-100">
                            <FiDroplet className="text-primary-600 text-3xl flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-primary-900 mb-2">Emergency Water Removal & Extraction</h3>
                                <p className="text-gray-600 text-sm">
                                    Rapid water extraction using powerful pumps and vacuums to prevent further damage
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4 p-6 bg-blue-50 rounded-lg border border-blue-100">
                            <FiWind className="text-primary-600 text-3xl flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-primary-900 mb-2">Structural Drying & Dehumidification</h3>
                                <p className="text-gray-600 text-sm">
                                    Industrial dehumidifiers and air movers to thoroughly dry affected areas
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4 p-6 bg-blue-50 rounded-lg border border-blue-100">
                            <FiTool className="text-primary-600 text-3xl flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-primary-900 mb-2">Repair & Rebuild Coordination</h3>
                                <p className="text-gray-600 text-sm">
                                    Complete restoration services from drywall replacement to flooring repairs
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4 p-6 bg-blue-50 rounded-lg border border-blue-100">
                            <FiShield className="text-primary-600 text-3xl flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-primary-900 mb-2">Mold Prevention & Sanitation</h3>
                                <p className="text-gray-600 text-sm">
                                    Antimicrobial treatments and thorough cleaning to prevent mold growth
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
