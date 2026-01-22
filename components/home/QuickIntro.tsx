"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function QuickIntro() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);



    return (
        <section ref={sectionRef} className="bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-12 min-h-[600px]">
                    {/* Left Side: Content (White Background) */}
                    <div className={`lg:col-span-7 px-6 py-16 sm:px-12 sm:py-20 lg:py-24 flex flex-col justify-center transition-all duration-1000 transform ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}>
                        <div className="max-w-2xl">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-900 mb-8 leading-tight">
                                Professional Houston Water Damage Restoration Services
                            </h2>
                            <div className="prose prose-lg text-gray-600 leading-relaxed mb-8">
                                <p className="mb-6">
                                    When disaster strikes, you need immediate <strong>Houston water damage restoration</strong> you can trust. From burst pipes to sewage backups, our IICRC-certified team provides 24/7 emergency response and arrives on-site in <strong>60 minutes or less</strong>.
                                </p>
                                <p>
                                    We act fast to extract water, utilize <strong>industrial-grade dehumidifiers</strong> to ensure your property is completely dry, and prevent secondary issues like mold growth. Don't let water damage spread—choose the local experts known for transparency and results.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Image (Sleek Visual) */}
                    <div className={`lg:col-span-5 relative min-h-[400px] lg:min-h-full transition-all duration-1000 delay-300 transform ${isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}>
                        <div className="absolute inset-0">
                            <Image
                                src="/images/technician_with_logo_intro.png"
                                alt="Professional Water Damage Restoration Technician"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                priority
                            />
                            {/* Gradient Overlay for subtle text contrast if needed, or just aesthetic */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent mix-blend-multiply"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
