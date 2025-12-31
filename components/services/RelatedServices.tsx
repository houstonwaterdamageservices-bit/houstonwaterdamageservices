import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

interface RelatedService {
    title: string;
    href: string;
    description: string;
}

interface RelatedServicesProps {
    currentService: string;
    services: RelatedService[];
}

export default function RelatedServices({ currentService, services }: RelatedServicesProps) {
    return (
        <section className="py-16 sm:py-20 bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-4">
                        Other Services We Offer
                    </h2>
                    <p className="text-xl text-gray-600">
                        Comprehensive restoration solutions for Houston homes and businesses
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <Link
                            key={index}
                            href={service.href}
                            className="group bg-neutral-50 p-6 rounded-xl border-2 border-gray-200 hover:border-primary-500 hover:shadow-lg transition-all"
                        >
                            <h3 className="text-xl font-bold text-primary-900 mb-3 group-hover:text-primary-600 transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 mb-4">{service.description}</p>
                            <span className="text-primary-600 font-semibold inline-flex items-center group-hover:translate-x-1 transition-transform">
                                Learn More
                                <FiArrowRight className="ml-2" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
