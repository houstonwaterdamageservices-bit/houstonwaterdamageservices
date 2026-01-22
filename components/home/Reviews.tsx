"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { FiStar } from "react-icons/fi";
import { FaQuoteLeft } from "react-icons/fa";
import Image from "next/image";

export default function Reviews() {
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollPosRef = useRef(0);
    const requestRef = useRef<number>();
    const startXRef = useRef(0);
    const lastScrollPosRef = useRef(0); // Position when drag started
    const contentWidthRef = useRef(0); // Width of one set of reviews

    const reviews = [
        {
            name: "Sarah Martinez",
            location: "Memorial, Houston",
            rating: 5,
            text: "They responded within 45 minutes of my call at 2 AM! The team was professional, efficient, and got our basement completely dried out.",
            image: "/images/reviews/sarah.png"
        },
        {
            name: "Michael Chen",
            location: "Sugar Land, TX",
            rating: 5,
            text: "After a pipe burst in our office, they handled everything from water extraction to repairs. Great communication throughout.",
            image: "/images/reviews/michael.png"
        },
        {
            name: "Jennifer Williams",
            location: "The Heights, Houston",
            rating: 5,
            text: "Excellent service! They helped us navigate the insurance claim process and restored our home beautifully after storm flooding.",
            image: "/images/reviews/jennifer.png"
        },
        {
            name: "Robert Johnson",
            location: "Katy, TX",
            rating: 5,
            text: "Very impressed with their professionalism. They explained every step and made sure we were comfortable with the process.",
            image: "/images/reviews/robert.png"
        }
    ];

    // Create 3 sets for seamless looping
    const loopedReviews = [...reviews, ...reviews, ...reviews];

    // Measure functionality
    useEffect(() => {
        const updateMeasurements = () => {
            if (!containerRef.current) return;
            const firstCard = containerRef.current.children[0] as HTMLElement;
            if (firstCard) {
                // Width = Card Width + Gap (24px/1.5rem)
                // We assume uniform width
                const cardWidth = firstCard.offsetWidth;
                const gap = 24;
                contentWidthRef.current = (cardWidth + gap) * reviews.length;
            }
        };

        updateMeasurements();
        window.addEventListener('resize', updateMeasurements);
        return () => window.removeEventListener('resize', updateMeasurements);
    }, [reviews.length]);

    // Animation Loop
    const animate = useCallback(() => {
        if (!isDragging) {
            scrollPosRef.current -= 0.5; // Auto-scroll speed
        }

        // Infinite Loop Logic
        if (contentWidthRef.current > 0) {
            const width = contentWidthRef.current;
            // If we've scrolled past the first set, reset to 0 (visually identical)
            if (scrollPosRef.current <= -width) {
                scrollPosRef.current += width;
            }
            // If we drag to the right past 0, snap back to -width
            if (scrollPosRef.current > 0) {
                scrollPosRef.current -= width;
            }
        }

        // Apply Transform
        if (containerRef.current) {
            containerRef.current.style.transform = `translate3d(${scrollPosRef.current}px, 0, 0)`;
        }

        requestRef.current = requestAnimationFrame(animate);
    }, [isDragging]);

    useEffect(() => {
        requestRef.current = requestAnimationFrame(animate);
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [animate]);

    // Drag Handlers
    const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDragging(true);
        const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
        startXRef.current = pageX;
        lastScrollPosRef.current = scrollPosRef.current;
        if (containerRef.current) {
            containerRef.current.style.cursor = 'grabbing';
        }
    };

    const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDragging) return;
        const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
        const delta = pageX - startXRef.current;
        scrollPosRef.current = lastScrollPosRef.current + delta;
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        if (containerRef.current) {
            containerRef.current.style.cursor = 'grab';
        }
    };

    return (
        <section className="py-24 bg-[#0B1120] relative overflow-hidden select-none">
            {/* Ambient Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/5 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/5 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12 text-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                    What Our Clients Say
                </h2>
                <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
            </div>

            {/* Slider Container */}
            <div
                className="relative w-full overflow-hidden cursor-grab active:cursor-grabbing"
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onMouseMove={handleMouseMove}
                onTouchStart={handleMouseDown}
                onTouchEnd={handleMouseUp}
                onTouchMove={handleMouseMove}
            >
                {/* Gradient Masks */}
                <div className="absolute top-0 left-0 w-8 md:w-32 h-full z-20 bg-gradient-to-r from-[#0B1120] to-transparent pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-8 md:w-32 h-full z-20 bg-gradient-to-l from-[#0B1120] to-transparent pointer-events-none"></div>

                <div
                    ref={containerRef}
                    className="flex gap-6 w-max will-change-transform"
                >
                    {loopedReviews.map((review, i) => (
                        <div
                            key={i}
                            className="w-[300px] md:w-[350px] flex-shrink-0 bg-[#1e293b]/40 backdrop-blur-md border border-white/5 p-6 rounded-xl hover:bg-[#1e293b]/60 transition-colors duration-300 pointer-events-none" // pointer-events-none ensures drag on card doesn't block parent handlers if image is dragged
                        >
                            <div className="mb-4">
                                <FaQuoteLeft className="text-blue-500/50 text-xl" />
                            </div>

                            <p className="text-gray-300 text-sm leading-relaxed mb-6 italic h-[80px]">
                                "{review.text}"
                            </p>

                            <div className="flex items-center gap-4 border-t border-white/5 pt-4">
                                <div className="w-10 h-10 relative rounded-full overflow-hidden border border-white/10 shrink-0">
                                    <Image
                                        src={review.image}
                                        alt={review.name}
                                        fill
                                        className="object-cover"
                                        draggable={false}
                                    />
                                </div>
                                <div>
                                    <h4 className="text-white font-medium text-sm">{review.name}</h4>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {[...Array(review.rating)].map((_, r) => (
                                                <FiStar key={r} className="text-yellow-500 fill-yellow-500 text-[10px]" />
                                            ))}
                                        </div>
                                        <span className="text-[10px] text-gray-500 border-l border-gray-700 pl-2">
                                            {review.location}
                                        </span>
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
