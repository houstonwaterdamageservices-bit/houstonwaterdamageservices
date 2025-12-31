import { FiCheckCircle } from "react-icons/fi";

interface WhatWeDoProps {
    title: string;
    items: string[];
}

export default function WhatWeDo({ title, items }: WhatWeDoProps) {
    return (
        <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-10 text-center">
                    {title}
                </h2>

                <div className="grid md:grid-cols-2 gap-4">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-start space-x-3 p-4 bg-primary-50 rounded-lg border border-primary-100"
                        >
                            <FiCheckCircle className="text-primary-600 text-xl flex-shrink-0 mt-0.5" />
                            <span className="text-gray-800 font-medium">{item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
