import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { FiMapPin, FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/service-areas" },
    title: "Service Areas | Houston Water Damage Services",
    description: "We serve Houston and surrounding areas including Katy, Sugar Land, Pearland, Cypress, Spring, The Woodlands, and more. 24/7 emergency restoration services.",
    keywords: ["Houston service areas", "water damage Houston areas", "restoration services Houston"],
};

export default function ServiceAreasPage() {
    const areas = [
        {
            name: "Houston",
            neighborhoods: [
                { name: "Downtown Houston", href: "/service-areas/downtown-houston" },
                { name: "Midtown", href: "#" },
                { name: "Uptown/Galleria", href: "/service-areas/galleria" },
                { name: "The Heights", href: "/service-areas/the-heights" },
                { name: "Montrose", href: "/service-areas/montrose" },
                { name: "River Oaks", href: "/service-areas/river-oaks" },
                { name: "Memorial", href: "/service-areas/memorial" },
                { name: "West University", href: "/service-areas/west-university" },
                { name: "Bellaire", href: "/service-areas/bellaire" },
                { name: "Meyerland", href: "/service-areas/meyerland" },
                { name: "Medical Center", href: "#" },
                { name: "Greenway Plaza", href: "#" },
                { name: "Energy Corridor", href: "/service-areas/katy-restoration" },
                { name: "Greater Heights", href: "/service-areas/the-heights" },
                { name: "Oak Forest", href: "#" },
                { name: "Garden Oaks", href: "#" },
            ]
        },
        {
            name: "West Houston",
            neighborhoods: [
                { name: "Katy", href: "/service-areas/katy-restoration" },
                { name: "Cinco Ranch", href: "/service-areas/katy-restoration" },
                { name: "Fulshear", href: "#" },
                { name: "Richmond", href: "/service-areas/richmond" },
                { name: "Rosenberg", href: "#" },
                { name: "Alief", href: "#" },
                { name: "Westchase", href: "#" },
                { name: "Spring Branch", href: "#" },
            ]
        },
        {
            name: "South Houston",
            neighborhoods: [
                { name: "Sugar Land", href: "/service-areas/sugar-land" },
                { name: "Missouri City", href: "/service-areas/missouri-city" },
                { name: "Pearland", href: "/service-areas/pearland" },
                { name: "Friendswood", href: "#" },
                { name: "League City", href: "/service-areas/league-city" },
                { name: "Manvel", href: "#" },
                { name: "Alvin", href: "#" },
                { name: "Stafford", href: "#" },
            ]
        },
        {
            name: "East Houston",
            neighborhoods: [
                { name: "Pasadena", href: "/service-areas/pasadena" },
                { name: "Deer Park", href: "#" },
                { name: "La Porte", href: "#" },
                { name: "Baytown", href: "/service-areas/baytown" },
                { name: "Channelview", href: "#" },
                { name: "Galena Park", href: "#" },
                { name: "Jacinto City", href: "#" },
            ]
        },
        {
            name: "North Houston",
            neighborhoods: [
                { name: "Spring", href: "/service-areas/spring" },
                { name: "The Woodlands", href: "/service-areas/the-woodlands" },
                { name: "Tomball", href: "/service-areas/tomball" },
                { name: "Cypress", href: "/service-areas/cypress" },
                { name: "Klein", href: "#" },
                { name: "Humble", href: "/service-areas/humble" },
                { name: "Kingwood", href: "/service-areas/kingwood" },
                { name: "Atascocita", href: "#" },
            ]
        },
    ];

    return (
        <>
            <Header />

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-50 via-white to-blue-50 pt-32 pb-16 sm:pt-36 sm:pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-900 leading-tight mb-6">
                            Service Areas
                        </h1>
                        <p className="text-xl text-gray-700 leading-relaxed">
                            Serving Houston and surrounding communities with 24/7 emergency restoration services
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Service Area */}
            <section className="py-16 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-4">
                            We Serve the Greater Houston Area
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Our emergency restoration team provides fast response throughout Houston and surrounding communities.
                            We typically arrive within 60-90 minutes anywhere in our service area.
                        </p>
                    </div>

                    {/* Service Areas Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                        {areas.map((area, index) => (
                            <div
                                key={index}
                                className="bg-neutral-50 p-6 rounded-xl border border-gray-200 shadow-sm"
                            >
                                <h3 className="text-2xl font-bold text-primary-900 mb-4 flex items-center">
                                    <FiMapPin className="mr-2 text-primary-600" />
                                    {area.name}
                                </h3>
                                <ul className="space-y-2">
                                    {area.neighborhoods.map((neighborhood, nIndex) => (
                                        <li key={nIndex} className="flex items-start text-gray-700">
                                            <FiCheckCircle className="text-primary-600 mt-1 mr-2 flex-shrink-0" />
                                            {neighborhood.href !== "#" ? (
                                                <a href={neighborhood.href} className="hover:text-primary-600 hover:underline transition-colors">
                                                    {neighborhood.name}
                                                </a>
                                            ) : (
                                                <span>{neighborhood.name}</span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Don't See Your Area */}
                    <div className="bg-primary-50 border-l-4 border-primary-600 p-8 rounded-lg text-center">
                        <h3 className="text-2xl font-bold text-primary-900 mb-4">
                            Don't See Your Area Listed?
                        </h3>
                        <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                            We serve many more locations throughout the greater Houston metropolitan area.
                            If you don't see your city or neighborhood listed, please call us - we likely serve your area!
                        </p>
                        <a
                            href="tel:13053998248"
                            className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors shadow-md"
                        >
                            Call +1 (305) 399-8248
                        </a>
                    </div>
                </div>
            </section>

            {/* Services We Provide */}
            <section className="py-16 sm:py-20 bg-neutral-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-8 text-center">
                        Services Available in All Areas
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                            <h3 className="text-xl font-bold text-primary-900 mb-4">Emergency Services</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                                    <div>
                                        <a href="/emergency-restoration-houston" className="font-semibold text-primary-600 hover:text-primary-700">
                                            24/7 Emergency Restoration
                                        </a>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                                    <div>
                                        <a href="/water-damage-restoration-houston-tx" className="font-semibold text-primary-600 hover:text-primary-700">
                                            Water Damage Restoration
                                        </a>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                                    <div>
                                        <a href="/storm-damage-restoration-houston" className="font-semibold text-primary-600 hover:text-primary-700">
                                            Storm Damage Restoration
                                        </a>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                            <h3 className="text-xl font-bold text-primary-900 mb-4">Specialized Services</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                                    <div>
                                        <a href="/fire-damage-restoration-houston" className="font-semibold text-primary-600 hover:text-primary-700">
                                            Fire Damage Restoration
                                        </a>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                                    <div>
                                        <a href="/mold-removal-houston" className="font-semibold text-primary-600 hover:text-primary-700">
                                            Mold Removal & Remediation
                                        </a>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <FiCheckCircle className="text-primary-600 mt-1 mr-3 flex-shrink-0" />
                                    <div>
                                        <a href="/sewage-cleanup-houston" className="font-semibold text-primary-600 hover:text-primary-700">
                                            Sewage Cleanup
                                        </a>
                                    </div>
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
                        Need Emergency Service?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8">
                        We're available 24/7 throughout the Houston area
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
