import Link from "next/link";
import { FiMapPin } from "react-icons/fi";

export default function ServiceAreasList() {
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
        <section className="py-16 sm:py-20 bg-neutral-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-4">
                        Serving Houston & Surrounding Areas
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        We&apos;re proud to serve Houston and the surrounding communities with rapid response times.
                    </p>
                </div>

                {/* Service Area Chips */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {areas.map((area, index) => (
                        <div
                            key={index}
                            className="inline-flex items-center bg-white text-primary-700 px-6 py-3 rounded-full border-2 border-primary-200 font-semibold hover:bg-primary-50 transition-colors shadow-sm"
                        >
                            <FiMapPin className="mr-2" />
                            {area}
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center">
                    <p className="text-gray-700 mb-4">
                        Don't see your area? We serve many more locations throughout Houston.
                    </p>
                    <Link
                        href="/service-areas"
                        className="inline-block text-primary-600 hover:text-primary-700 font-semibold underline"
                    >
                        View All Service Areas →
                    </Link>
                </div>
            </div>
        </section>
    );
}
