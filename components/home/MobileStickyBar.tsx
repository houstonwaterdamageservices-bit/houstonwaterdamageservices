"use client";

import { FiPhone } from "react-icons/fi";

export default function MobileStickyBar() {
    const scrollToEstimate = (e: React.MouseEvent) => {
        e.preventDefault();
        const element = document.getElementById("estimate");
        element?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t-2 border-gray-200 shadow-2xl">
            <div className="grid grid-cols-2 gap-2 p-3">
                <a
                    href="tel:13053998248"
                    className="flex items-center justify-center bg-accent-600 text-white py-3 rounded-lg font-bold hover:bg-accent-700 transition-colors shadow-md"
                >
                    <FiPhone className="mr-2" />
                    Call 24/7
                </a>
                <button
                    onClick={scrollToEstimate}
                    className="flex items-center justify-center bg-primary-600 text-white py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors shadow-md"
                >
                    Estimate
                </button>
            </div>
        </div>
    );
}
