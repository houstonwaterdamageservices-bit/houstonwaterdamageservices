import { FiClock, FiShield, FiMapPin, FiFileText } from "react-icons/fi";

export default function TrustBadgesRow() {
    const badges = [
        {
            icon: <FiClock className="text-accent-600 text-3xl mb-2" />,
            text: "24/7 Emergency Response",
        },
        {
            icon: <FiShield className="text-primary-600 text-3xl mb-2" />,
            text: "Licensed & Insured",
        },
        {
            icon: <FiMapPin className="text-green-600 text-3xl mb-2" />,
            text: "Local Houston Team",
        },
        {
            icon: <FiFileText className="text-blue-600 text-3xl mb-2" />,
            text: "Insurance Help",
        },
    ];

    return (
        <section className="py-12 bg-white border-y border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {badges.map((badge, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            {badge.icon}
                            <span className="text-sm font-semibold text-gray-800">{badge.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
