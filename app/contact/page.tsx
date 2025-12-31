"use client";

import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend } from "react-icons/fi";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Contact form submitted:", formData);
        alert("Thank you for contacting us! We'll get back to you shortly.");
        setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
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
        <>
            <Header />

            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-50 via-white to-blue-50 pt-32 pb-16 sm:pt-36 sm:pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-900 leading-tight mb-6">
                            Contact Us
                        </h1>
                        <p className="text-xl text-gray-700 leading-relaxed">
                            Get in touch with our team for emergency services or general inquiries
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info & Form */}
            <section className="py-16 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Information */}
                        <div>
                            <h2 className="text-3xl font-bold text-primary-900 mb-8">Get In Touch</h2>

                            <div className="space-y-6 mb-8">
                                {/* Phone */}
                                <div className="flex items-start">
                                    <div className="bg-primary-100 p-3 rounded-lg">
                                        <FiPhone className="text-primary-600 text-2xl" />
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="font-bold text-primary-900 mb-1">Phone</h3>
                                        <a
                                            href="tel:7135550199"
                                            className="text-gray-700 hover:text-primary-600 transition-colors"
                                        >
                                            (713) 555-0199
                                        </a>
                                        <p className="text-sm text-gray-600 mt-1">24/7 Emergency Line</p>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="flex items-start">
                                    <div className="bg-primary-100 p-3 rounded-lg">
                                        <FiMail className="text-primary-600 text-2xl" />
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="font-bold text-primary-900 mb-1">Email</h3>
                                        <a
                                            href="mailto:help@houstonwaterdamgeservices.com"
                                            className="text-gray-700 hover:text-primary-600 transition-colors break-all"
                                        >
                                            help@houstonwaterdamgeservices.com
                                        </a>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="flex items-start">
                                    <div className="bg-primary-100 p-3 rounded-lg">
                                        <FiMapPin className="text-primary-600 text-2xl" />
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="font-bold text-primary-900 mb-1">Service Area</h3>
                                        <p className="text-gray-700">
                                            Houston, TX<br />
                                            and Surrounding Areas
                                        </p>
                                    </div>
                                </div>

                                {/* Hours */}
                                <div className="flex items-start">
                                    <div className="bg-primary-100 p-3 rounded-lg">
                                        <FiClock className="text-primary-600 text-2xl" />
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="font-bold text-primary-900 mb-1">Hours</h3>
                                        <p className="text-gray-700">
                                            24/7 Emergency Response<br />
                                            Available Every Day
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Emergency Notice */}
                            <div className="bg-accent-50 border-l-4 border-accent-600 p-6 rounded-lg">
                                <h3 className="font-bold text-accent-900 mb-2 flex items-center">
                                    <FiPhone className="mr-2" />
                                    Emergency?
                                </h3>
                                <p className="text-accent-800 mb-3">
                                    For immediate assistance with water damage, fire damage, or other emergencies, call us now:
                                </p>
                                <a
                                    href="tel:7135550199"
                                    className="inline-block bg-accent-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-accent-700 transition-colors"
                                >
                                    Call (713) 555-0199
                                </a>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div>
                            <h2 className="text-3xl font-bold text-primary-900 mb-8">Send Us a Message</h2>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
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

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                                            Email *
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

                                    <div>
                                        <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                                            Phone *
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

                                <div>
                                    <label htmlFor="subject" className="block text-gray-700 font-semibold mb-2">
                                        Subject *
                                    </label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white"
                                    >
                                        <option value="">Select a subject...</option>
                                        <option value="emergency">Emergency Service</option>
                                        <option value="estimate">Request Estimate</option>
                                        <option value="question">General Question</option>
                                        <option value="insurance">Insurance Inquiry</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                                        placeholder="Tell us about your situation..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-primary-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center"
                                >
                                    <FiSend className="mr-2" />
                                    Send Message
                                </button>

                                <p className="text-sm text-gray-600 text-center">
                                    We typically respond within 1-2 hours during business hours
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
