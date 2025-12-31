"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: "What is the Houston water damage restoration cost?",
            answer: "The cost of water damage restoration in Houston varies based on several factors including the category of water (clean, gray, or black water), the extent of damage, square footage affected, and drying time required. Most residential jobs range from $1,500 to $7,500, though extensive damage can cost more. We provide free estimates and work with your insurance company to help minimize out-of-pocket expenses. Every situation is unique, so we recommend calling us for an accurate assessment.",
        },
        {
            question: "How quickly can you respond to an emergency?",
            answer: "We offer 24/7 emergency response and typically arrive on-site within 60 minutes of your call in the Houston area. Fast response is critical to preventing secondary damage like mold growth and structural issues.",
        },
        {
            question: "Will water damage always lead to mold?",
            answer: "Not necessarily. Mold typically begins growing within 24-48 hours of water exposure. Our rapid response and thorough drying process are designed to prevent mold growth. We use industrial dehumidifiers and moisture meters to ensure complete drying.",
        },
        {
            question: "Is sewage cleanup dangerous?",
            answer: "Yes, sewage contains harmful bacteria, viruses, and pathogens that pose serious health risks. Never attempt to clean sewage yourself. Our certified technicians use proper protective equipment, antimicrobial treatments, and safe disposal methods to handle sewage cleanup.",
        },
        {
            question: "Do you handle commercial water damage jobs?",
            answer: "Absolutely! We serve both residential and commercial properties throughout Houston. Our team has experience with offices, retail spaces, warehouses, restaurants, and other commercial facilities. We understand the importance of minimizing business downtime.",
        },
        {
            question: "What should I do immediately after discovering water damage?",
            answer: "First, ensure safety by avoiding electrical hazards and contaminated water. If possible, turn off the water source. Take photos for insurance documentation. Then call us immediately at (713) 555-0199. Do not delay—the longer water sits, the more damage it causes.",
        },
        {
            question: "How long does the restoration process take?",
            answer: "The timeline depends on the extent of damage. Simple water extraction and drying might take 3-5 days, while extensive restoration with repairs can take 1-2 weeks or more. We'll provide a detailed timeline after our initial inspection.",
        },
        {
            question: "Will my insurance cover water damage restoration?",
            answer: "Most homeowners insurance policies cover sudden and accidental water damage (like burst pipes), but may not cover gradual damage or flooding. We recommend reviewing your policy and can help you navigate the claims process with proper documentation.",
        },
    ];

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-16 sm:py-20 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-xl text-gray-600">
                        Get answers to common questions about water damage restoration in Houston.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                            >
                                <span className="font-bold text-gray-900 text-lg pr-4">
                                    {faq.question}
                                </span>
                                {openIndex === index ? (
                                    <FiChevronUp className="text-primary-600 text-2xl flex-shrink-0" />
                                ) : (
                                    <FiChevronDown className="text-gray-400 text-2xl flex-shrink-0" />
                                )}
                            </button>
                            {openIndex === index && (
                                <div className="px-6 pb-6 text-gray-700 leading-relaxed">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
