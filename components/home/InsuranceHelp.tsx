import { FiFileText, FiCamera, FiClipboard, FiAlertCircle } from "react-icons/fi";

export default function InsuranceHelp() {
    return (
        <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                            Insurance Claim Help & Documentation
                        </h2>
                        <p className="text-xl text-gray-600">
                            We work directly with your insurance company to make the claims process as smooth as possible.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        <div className="flex items-start space-x-4">
                            <FiCamera className="text-primary-600 text-3xl flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-gray-900 mb-2 text-lg">
                                    Detailed Photo Documentation
                                </h3>
                                <p className="text-gray-600">
                                    We take comprehensive photos of all damage before, during, and after restoration to support your claim.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <FiClipboard className="text-primary-600 text-3xl flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-gray-900 mb-2 text-lg">
                                    Moisture Reading Reports
                                </h3>
                                <p className="text-gray-600">
                                    Daily moisture readings and drying logs provide clear evidence of the restoration progress.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <FiFileText className="text-primary-600 text-3xl flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-gray-900 mb-2 text-lg">
                                    Adjuster-Friendly Reports
                                </h3>
                                <p className="text-gray-600">
                                    Our detailed reports are formatted to meet insurance company requirements and expectations.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <FiClipboard className="text-primary-600 text-3xl flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-bold text-gray-900 mb-2 text-lg">
                                    Direct Billing Available
                                </h3>
                                <p className="text-gray-600">
                                    In many cases, we can bill your insurance company directly to minimize your out-of-pocket expenses.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Disclaimer */}
                    <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg flex items-start">
                        <FiAlertCircle className="text-blue-600 text-2xl flex-shrink-0 mr-4 mt-1" />
                        <div>
                            <h4 className="font-bold text-gray-900 mb-2">Important Note</h4>
                            <p className="text-gray-700">
                                While we provide comprehensive documentation and work with insurance companies regularly, coverage varies by policy. We recommend reviewing your specific policy details and deductibles. We're here to help you understand the process and maximize your claim potential.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
