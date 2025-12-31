import Link from "next/link";
import { FiMapPin } from "react-icons/fi";

export default function ServiceAreas() {
    const areas = [
        "Downtown",
        "Midtown",
        "The Heights",
        "Montrose",
        "Memorial",
        "West University",
        "Galleria",
        "Katy",
        "Sugar Land",
        "Pasadena",
        "Pearland",
        "Cypress",
        "Spring",
    ];

    return (
        <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Proudly Serving Houston & Nearby Areas
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
                        As a trusted Houston water damage company, we provide fast, professional restoration services throughout the greater Houston metropolitan area and surrounding communities.
                    </p>
                </div>

                {/* Service Area Chips */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {areas.map((area, index) => (
                        <div
                            key={index}
                            className="inline-flex items-center bg-primary-50 text-primary-700 px-6 py-3 rounded-full border border-primary-200 font-semibold hover:bg-primary-100 transition-colors"
                        >
                            <FiMapPin className="mr-2" />
                            {area}
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center bg-gradient-to-r from-primary-50 to-blue-50 p-8 rounded-xl border border-primary-100">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        Don't See Your Area Listed?
                    </h3>
                    <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                        We serve many more neighborhoods throughout the Houston area. Contact us to confirm service availability in your location.
                    </p>
                    <Link
                        href="/service-areas"
                        className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-md"
                    >
                        View All Service Areas
                    </Link>
                </div>
            </div>
        </section>
    );
}
