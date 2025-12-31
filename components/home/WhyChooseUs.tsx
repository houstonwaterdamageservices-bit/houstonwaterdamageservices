import { FiClock, FiTool, FiFileText, FiUsers, FiHome, FiMessageSquare } from "react-icons/fi";

export default function WhyChooseUs() {
    const benefits = [
        {
            icon: <FiClock className="text-4xl text-accent-600" />,
            title: "24/7 Rapid Response",
            description: "We're available around the clock for emergency water damage situations with fast dispatch times.",
        },
        {
            icon: <FiTool className="text-4xl text-primary-600" />,
            title: "Professional Equipment",
            description: "Industrial-grade water extractors, dehumidifiers, and moisture detection technology.",
        },
        {
            icon: <FiFileText className="text-4xl text-blue-600" />,
            title: "Clear Documentation",
            description: "Detailed reports, photos, and moisture readings for insurance claims and your records.",
        },
        {
            icon: <FiUsers className="text-4xl text-green-600" />,
            title: "Respectful Technicians",
            description: "Our Houston water damage contractors are certified, background-checked, and courteous professionals.",
        },
        {
            icon: <FiHome className="text-4xl text-purple-600" />,
            title: "Residential + Commercial",
            description: "We serve both homeowners and businesses throughout the Houston area.",
        },
        {
            icon: <FiMessageSquare className="text-4xl text-orange-600" />,
            title: "Transparent Communication",
            description: "Regular updates throughout the restoration process so you're never left wondering.",
        },
    ];

    return (
        <section className="py-16 sm:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Why Choose Our Houston Water Damage Company
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        When comparing Houston water damage companies, our commitment to quality, speed, and customer care sets us apart.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100"
                        >
                            <div className="mb-4">{benefit.icon}</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                {benefit.title}
                            </h3>
                            <p className="text-gray-600">{benefit.description}</p>
                        </div>
                    ))}
                </div>

                {/* Trust Statement */}
                <div className="mt-12 text-center bg-white p-8 rounded-xl shadow-md max-w-4xl mx-auto">
                    <p className="text-lg text-gray-700 leading-relaxed">
                        We understand how stressful water damage can be. That's why our team works quickly and efficiently to minimize disruption while delivering the highest quality restoration services. Trust our experienced professionals to restore your property with care and expertise.
                    </p>
                </div>
            </div>
        </section>
    );
}
