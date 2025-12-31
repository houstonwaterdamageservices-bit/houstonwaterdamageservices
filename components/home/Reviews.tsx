"use client";

import { useState, useEffect, useRef } from "react";
import { FiStar, FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Reviews() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [dragStart, setDragStart] = useState(0);
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const reviews = [
        {
            name: "Sarah Martinez",
            location: "Memorial, Houston",
            rating: 5,
            text: "They responded within 45 minutes of my call at 2 AM! The team was professional, efficient, and got our basement completely dried out. Highly recommend!",
        },
        {
            name: "Michael Chen",
            location: "Sugar Land, TX",
            rating: 5,
            text: "After a pipe burst in our office, they handled everything from water extraction to repairs. Great communication throughout the entire process.",
        },
        {
            name: "Jennifer Williams",
            location: "The Heights, Houston",
            rating: 5,
            text: "Excellent service! They helped us navigate the insurance claim process and restored our home beautifully after storm flooding.",
        },
        {
            name: "Robert Johnson",
            location: "Katy, TX",
            rating: 5,
            text: "Very impressed with their professionalism and attention to detail. They explained every step and made sure we were comfortable with the process.",
        },
        {
            name: "Lisa Thompson",
            location: "Pearland, TX",
            rating: 5,
            text: "Fast, friendly, and thorough. They saved our hardwood floors and prevented mold growth. Worth every penny!",
        },
        {
            name: "David Rodriguez",
            location: "Cypress, TX",
            rating: 5,
            text: "Outstanding work! They turned a disaster into a manageable situation. Their team was respectful of our home and belongings.",
        },
    ];

    // Auto-slide every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            if (!isDragging) {
                nextSlide();
            }
        }, 5000);

        return () => clearInterval(interval);
    }, [currentIndex, isDragging]);

    const nextSlide = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex((prev) => (prev + 1) % reviews.length);
        setTimeout(() => setIsTransitioning(false), 500);
    };

    const prevSlide = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
        setTimeout(() => setIsTransitioning(false), 500);
    };

    const goToSlide = (index: number) => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex(index);
        setTimeout(() => setIsTransitioning(false), 500);
    };

    // Mouse drag handlers
    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setDragStart(e.clientX);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        const offset = e.clientX - dragStart;
        setDragOffset(offset);
    };

    const handleMouseUp = () => {
        if (!isDragging) return;
        setIsDragging(false);

        // If dragged more than 50px, change slide
        if (dragOffset > 50) {
            prevSlide();
        } else if (dragOffset < -50) {
            nextSlide();
        }

        setDragOffset(0);
    };

    const handleMouseLeave = () => {
        if (isDragging) {
            handleMouseUp();
        }
    };

    // Touch handlers for mobile
    const handleTouchStart = (e: React.TouchEvent) => {
        setIsDragging(true);
        setDragStart(e.touches[0].clientX);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging) return;
        const offset = e.touches[0].clientX - dragStart;
        setDragOffset(offset);
    };

    const handleTouchEnd = () => {
        handleMouseUp();
    };

    // Get 3 visible cards
    const getVisibleReviews = () => {
        const visible = [];
        for (let i = 0; i < 3; i++) {
            const index = (currentIndex + i) % reviews.length;
            visible.push({ ...reviews[index], originalIndex: index });
        }
        return visible;
    };

    const visibleReviews = getVisibleReviews();

    return (
        <section className="py-16 sm:py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary-900 mb-4">
                        Real Reviews From Houston Customers
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Don't just take our word for it—see what our satisfied customers have to say about our water damage restoration services.
                    </p>
                </div>

                {/* Slider Container */}
                <div className="relative">
                    {/* Reviews Grid - 3 cards with drag */}
                    <div
                        ref={containerRef}
                        className="grid md:grid-cols-3 gap-6 mb-8 cursor-grab active:cursor-grabbing select-none"
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseLeave}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        style={{
                            transform: `translateX(${dragOffset}px)`,
                            transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                    >
                        {visibleReviews.map((review, idx) => (
                            <div
                                key={`${review.originalIndex}-${idx}`}
                                className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                            >
                                {/* Star Rating */}
                                <div className="flex justify-center mb-4">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <FiStar
                                            key={i}
                                            className="text-yellow-400 fill-yellow-400 text-xl"
                                        />
                                    ))}
                                </div>

                                {/* Review Text */}
                                <p className="text-gray-700 text-center italic mb-6 leading-relaxed min-h-[120px]">
                                    "{review.text}"
                                </p>

                                {/* Reviewer Info */}
                                <div className="text-center border-t border-gray-200 pt-4">
                                    <p className="font-bold text-primary-900">
                                        {review.name}
                                    </p>
                                    <p className="text-sm text-gray-600">{review.location}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={prevSlide}
                        disabled={isTransitioning}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 bg-white text-primary-600 p-3 rounded-full shadow-lg hover:bg-primary-600 hover:text-white transition-all z-10 disabled:opacity-50"
                        aria-label="Previous reviews"
                    >
                        <FiChevronLeft size={24} />
                    </button>
                    <button
                        onClick={nextSlide}
                        disabled={isTransitioning}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 bg-white text-primary-600 p-3 rounded-full shadow-lg hover:bg-primary-600 hover:text-white transition-all z-10 disabled:opacity-50"
                        aria-label="Next reviews"
                    >
                        <FiChevronRight size={24} />
                    </button>
                </div>

                {/* Dot Indicators */}
                <div className="flex justify-center mt-8 gap-2">
                    {reviews.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            disabled={isTransitioning}
                            className={`h-3 rounded-full transition-all ${index === currentIndex
                                    ? "w-8 bg-primary-600"
                                    : "w-3 bg-gray-300 hover:bg-primary-400"
                                }`}
                            aria-label={`Go to review ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
