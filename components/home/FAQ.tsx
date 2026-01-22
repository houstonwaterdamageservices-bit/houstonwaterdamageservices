"use client";

import { useState } from "react";
import { FiChevronDown, FiHelpCircle, FiCheck } from "react-icons/fi";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: "How much does water damage restoration cost?",
            quickAnswer: "Typical Range: $1,500 - $7,500",
            answer: "The cost of water damage restoration in Houston varies based on several factors including the category of water (clean, gray, or black water), the extent of damage, square footage affected, and drying time required. Most residential jobs range from $1,500 to $7,500, though extensive damage can cost more. We provide free estimates and minimize out-of-pocket expenses.",
        },
        {
            question: "How quickly can you arrive to my property?",
            quickAnswer: "Within 60 Minutes (24/7)",
            answer: "We offer 24/7 emergency response and typically arrive on-site within 60 minutes of your call in the Houston area. Fast response is critical to preventing secondary damage like mold growth and structural issues.",
        },
        {
            question: "Will water damage lead to mold?",
            quickAnswer: "Growth starts in 24-48 Hours",
            answer: "Not necessarily, but speed is key. Mold typically begins growing within 24-48 hours of water exposure. Our rapid response and thorough drying process are designed to prevent mold growth. We use industrial dehumidifiers and moisture meters to ensure complete drying.",
        },
        {
            question: "Is sewage cleanup dangerous?",
            quickAnswer: "Yes - High Biohazard Risk",
            answer: "Yes, sewage contains harmful bacteria, viruses, and pathogens that pose serious health risks. Never attempt to clean sewage yourself. Our certified technicians use proper protective equipment and safe disposal methods.",
        },
        {
            question: "Do you handle commercial properties?",
            quickAnswer: "Yes - All Business Types",
            answer: "Absolutely! We serve both residential and commercial properties throughout Houston. Our team has experience with offices, retail spaces, warehouses, restaurants, and other commercial facilities.",
        },
        {
            question: "What should I do immediately?",
            quickAnswer: "Ensure Safety & Stop Water",
            answer: "First, ensure safety by avoiding electrical hazards and contaminated water. If possible, turn off the water source. Take photos for insurance documentation. Then call us immediately at +1 (305) 399-8248.",
        },
        {
            question: "How long does restoration take?",
            quickAnswer: "3-5 Days (Cleanup only)",
            answer: "The timeline depends on the extent of damage. Simple water extraction and drying might take 3-5 days, while extensive restoration with repairs can take 1-2 weeks or more. We'll provide a detailed timeline after our initial inspection.",
        },
        {
            question: "Does insurance cover this?",
            quickAnswer: "Yes - 'Sudden & Accidental' damage",
            answer: "Most homeowners insurance policies cover sudden and accidental water damage (like burst pipes), but may not cover gradual damage or flooding. We recommend reviewing your policy and can help you navigate the claims process.",
        },
    ];

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 sm:py-28 bg-[#F8FAFC]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Expert Answers Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1.5 mb-5 text-xs font-bold tracking-widest text-[#3B82F6] uppercase bg-blue-50 rounded-full">
                        FAQs
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                        Expert Answers
                    </h2>
                    <p className="text-lg text-slate-500 font-medium">
                        Direct facts followed by role-based insights
                    </p>
                </div>

                {/* Question Cards */}
                <div className="space-y-6">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden transition-shadow hover:shadow-md"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full text-left p-6 sm:p-8 focus:outline-none"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className="mt-1 flex-shrink-0">
                                            <FiHelpCircle className="text-2xl text-[#3B82F6]" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 mb-5 leading-snug pr-8">
                                                {faq.question}
                                            </h3>

                                            {/* Blue Quick Answer Box */}
                                            <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2.5 rounded-lg border border-blue-100">
                                                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                                                    Quick Answer:
                                                </span>
                                                <span className="text-sm font-bold text-slate-900">
                                                    {faq.quickAnswer}
                                                </span>
                                                <FiCheck className="text-blue-500 text-lg ml-1" />
                                            </div>
                                        </div>
                                    </div>

                                    <FiChevronDown
                                        className={`text-slate-400 text-2xl transition-transform duration-300 flex-shrink-0 mt-1 ${openIndex === index ? "rotate-180" : ""}`}
                                    />
                                </div>
                            </button>

                            {/* Expanded Answer */}
                            <div
                                className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                            >
                                <div className="overflow-hidden">
                                    <div className="px-8 pb-8 pt-0 pl-[4.5rem]">
                                        <div className="h-px w- full bg-slate-100 mb-6"></div>
                                        <p className="text-slate-600 leading-relaxed text-lg">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
