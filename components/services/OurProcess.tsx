interface ProcessStep {
    number: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

interface OurProcessProps {
    title: string;
    steps: ProcessStep[];
}

export default function OurProcess({ title, steps }: OurProcessProps) {
    return (
        <section className="py-16 sm:py-20 bg-neutral-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-12 text-center">
                    {title}
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="relative">
                            <div className="bg-white p-6 rounded-xl border-2 border-primary-100 h-full shadow-sm hover:shadow-md transition-shadow">
                                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                                    {step.number}
                                </div>
                                <div className="mb-4 mt-4 text-primary-600 text-4xl">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold text-primary-900 mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-gray-600">{step.description}</p>
                            </div>
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                                    <svg
                                        className="w-8 h-8 text-primary-300"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
