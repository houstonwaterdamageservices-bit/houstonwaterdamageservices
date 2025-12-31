"use client";

import { useState } from "react";
import { FiSend } from "react-icons/fi";

export default function EstimateForm() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        address: "",
        service: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Form submission logic would go here
        console.log("Form submitted:", formData);
        alert("Thank you! We'll contact you shortly to discuss your estimate.");
        // Reset form
        setFormData({
            name: "",
            phone: "",
            email: "",
            address: "",
            service: "",
            message: "",
        });
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <section id="estimate" className="py-16 sm:py-20 bg-gradient-to-br from-primary-600 to-blue-700">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                        Get a Free Estimate
                    </h2>
                    <p className="text-xl text-blue-100">
                        Fill out the form below and we'll contact you within 30 minutes to discuss your water damage restoration needs.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10"
                >
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-gray-700 font-semibold mb-2"
                            >
                                Full Name *
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                placeholder="John Smith"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="phone"
                                className="block text-gray-700 font-semibold mb-2"
                            >
                                Phone Number *
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                placeholder="(713) 555-0100"
                            />
                        </div>
                    </div>

                    <div className="mb-6">
                        <label
                            htmlFor="email"
                            className="block text-gray-700 font-semibold mb-2"
                        >
                            Email Address *
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            placeholder="john@example.com"
                        />
                    </div>

                    <div className="mb-6">
                        <label
                            htmlFor="address"
                            className="block text-gray-700 font-semibold mb-2"
                        >
                            Property Address / ZIP Code *
                        </label>
                        <input
                            type="text"
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                            placeholder="123 Main St, Houston, TX 77001"
                        />
                    </div>

                    <div className="mb-6">
                        <label
                            htmlFor="service"
                            className="block text-gray-700 font-semibold mb-2"
                        >
                            Service Needed *
                        </label>
                        <select
                            id="service"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
                        >
                            <option value="">Select a service...</option>
                            <option value="emergency">Emergency Water Damage</option>
                            <option value="water">Water Damage Restoration</option>
                            <option value="fire">Fire Damage Restoration</option>
                            <option value="mold">Mold Removal</option>
                            <option value="sewage">Sewage Cleanup</option>
                            <option value="storm">Storm Damage Restoration</option>
                        </select>
                    </div>

                    <div className="mb-6">
                        <label
                            htmlFor="message"
                            className="block text-gray-700 font-semibold mb-2"
                        >
                            Additional Details
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={4}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                            placeholder="Please describe your situation and any urgent concerns..."
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-accent-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-accent-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center"
                    >
                        <FiSend className="mr-2" />
                        Request Estimate
                    </button>

                    <p className="text-sm text-gray-600 text-center mt-6">
                        By submitting this form, you agree to be contacted by Houston Water Damage Services regarding your request. We respect your privacy and will never share your information with third parties.
                    </p>
                </form>
            </div>
        </section>
    );
}
