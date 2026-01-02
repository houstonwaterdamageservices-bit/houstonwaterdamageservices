"use client";

import { useEffect, useState, useRef } from "react";
import { FiStar } from "react-icons/fi";
import { FaQuoteLeft } from "react-icons/fa";
import Image from "next/image";

export default function Reviews() {
    const [rotation, setRotation] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [startRotation, setStartRotation] = useState(0);
    const autoRotateRef = useRef<NodeJS.Timeout | null>(null);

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
        },
        {
            name: "Lisa Thompson",
            location: "Pearland, TX",
            rating: 5,
            text: "Fast, friendly, and thorough. They saved our hardwood floors and prevented mold growth. Worth every penny!",
            image: "/images/reviews/lisa.png"
        },
        {
            name: "David Rodriguez",
            location: "Cypress, TX",
            rating: 5,
            text: "Outstanding work! They turned a disaster into a manageable situation. Their team was respectful of our home.",
            image: "/images/reviews/david.png"
        },
    ];

    // Auto-rotation (slower)
    useEffect(() => {
        if (!isDragging) {
            autoRotateRef.current = setInterval(() => {
                setRotation((prev) => prev - 0.2); // Slow continuous rotation
            }, 20);
        }
        return () => {
            if (autoRotateRef.current) clearInterval(autoRotateRef.current);
        };
    }, [isDragging]);

    // Drag Handlers
    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setStartX(e.pageX);
        setStartRotation(rotation);
        if (autoRotateRef.current) clearInterval(autoRotateRef.current);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        const deltaX = e.pageX - startX;
        setRotation(startRotation + deltaX * 0.5); // Sensitivity
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    // Click to Front (Rotate card to face user)
    const handleClickToFront = (index: number) => {
        // Calculate target angle
        const slice = 360 / reviews.length;
        // Target is angle where item is at 0 degrees (front)
        // Item angle = index * slice
        // Total rotation + item angle should = k * 360 (effectively 0 or 360) or aligned to front Z
        // Actually, we want the global rotation to position this item at 0deg (translateZ)

        // Current global position of item: (index * slice + rotation) % 360
        // We want (index * slice + targetRotation) % 360 == 0
        // So targetRotation = - (index * slice)

        // To prevent wild spins, find nearest multiple of 360
        const targetBase = -(index * slice);

        // Adjust for current rotation to find shortest path
        // current rotation might be -7500. We want a value close to that.
        const current = rotation;
        // Normalize current to 0-360 range for offset calculation? No, keep it linear.

        // Approximate rounds
        const rounds = Math.round(current / 360);
        let target = (rounds * 360) + targetBase;

        // Optimizing shortest path:
        if (Math.abs(target - current) > 180) {
            if (target > current) target -= 360;
            else target += 360;
        }

        setRotation(target);
    };

    return (
        <section
            className="py-24 sm:py-32 bg-[#0B1120] relative overflow-hidden select-none"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
        >
            {/* Ambient Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-10 lg:mb-20">

                    <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                        Real Reviews From Houston Customers
                    </h2>
                </div>

                {/* DESKTOP 3D CAROUSEL */}
                <div
                    className="hidden lg:flex justify-center items-center h-[500px] relative perspective-1000 cursor-grab active:cursor-grabbing"
                    onMouseDown={handleMouseDown}
                >
                    <div
                        className="orbit-cradle w-[600px] h-[300px] absolute preserve-3d transition-transform duration-700 ease-out"
                        style={{
                            transform: `rotateY(${rotation}deg)`,
                            // If user is dragging, remove transition for instant response
                            transition: isDragging ? 'none' : 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                        }}
                    >
                        {reviews.map((review, i) => {
                            const angle = i * (360 / reviews.length);
                            return (
                                <div
                                    key={i}
                                    className="absolute top-1/2 left-1/2 w-[280px] -ml-[140px] -mt-[160px] preserve-3d"
                                    onClick={(e) => {
                                        e.stopPropagation(); // Prevent drag start if clicking? No, separate logic.
                                        handleClickToFront(i);
                                    }}
                                    style={{
                                        transform: `rotateY(${angle}deg) translateZ(450px)`,
                                    }}
                                >
                                    {/* Card Content - Counter Rotated to always face front?? 
                                       User asked "flip to screen on a front". Usually simple carousels face outward.
                                       If we want them to face the viewer always, we rotateY(-globalRotation - angle). 
                                       But usually standard carousels rotate with the ring. Let's keep them facing OUT (billboard only slightly or standard).
                                       Standard feels more "3D". 
                                     */}
                                    <div className="bg-[#1e293b]/90 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-xl h-full flex flex-col relative group hover:bg-[#1e293b] transition-all duration-300 hover:scale-105 hover:border-blue-500/30">

                                        <div className="absolute -top-3 -left-3 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                                            <FaQuoteLeft className="text-white text-xs" />
                                        </div>

                                        <div className="flex-1 mb-3 pt-2">
                                            <div className="flex gap-1 mb-2">
                                                {[...Array(review.rating)].map((_, r) => (
                                                    <FiStar key={r} className="text-yellow-400 fill-yellow-400 text-xs" />
                                                ))}
                                            </div>
                                            <p className="text-gray-300 text-sm leading-relaxed italic line-clamp-4">
                                                "{review.text}"
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-3 border-t border-white/5 pt-3">
                                            <div className="w-10 h-10 rounded-full border-2 border-blue-500/20 overflow-hidden relative">
                                                <Image
                                                    src={review.image}
                                                    alt={review.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div>
                                                <p className="font-bold text-white text-xs">{review.name}</p>
                                                <p className="text-[10px] text-blue-400 uppercase tracking-wider">{review.location}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Central Glowing Core */}
                    <div className="absolute w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="absolute w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full shadow-[0_0_40px_rgba(37,99,235,0.5)] flex items-center justify-center z-0 animate-pulse">
                        <span className="text-xl font-bold text-white/50">H</span>
                    </div>
                </div>

                {/* MOBILE VIEW (Horizontal Scroll Snap) */}
                <div className="lg:hidden">
                    <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 -mx-4 px-4 scrollbar-hide">
                        {reviews.map((review, i) => (
                            <div key={i} className="snap-center shrink-0 w-[85vw] sm:w-[350px]">
                                <div className="bg-[#1e293b]/90 backdrop-blur border border-white/10 p-6 rounded-2xl shadow-lg h-full relative">
                                    <div className="absolute -top-3 -right-3">
                                        <div className="bg-blue-600/20 p-2 rounded-full backdrop-blur-sm border border-blue-500/30">
                                            <FaQuoteLeft className="text-blue-400" />
                                        </div>
                                    </div>

                                    <div className="flex gap-1 mb-4">
                                        {[...Array(review.rating)].map((_, r) => (
                                            <FiStar key={r} className="text-yellow-400 fill-yellow-400 text-sm" />
                                        ))}
                                    </div>

                                    <p className="text-gray-300 mb-6 italic min-h-[80px]">
                                        "{review.text}"
                                    </p>

                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-full bg-gray-700 overflow-hidden relative border-2 border-white/10">
                                            <Image
                                                src={review.image}
                                                alt={review.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-sm">{review.name}</h4>
                                            <p className="text-xs text-gray-400">{review.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            <style jsx>{`
                .perspective-1000 {
                    perspective: 1200px;
                }
                .preserve-3d {
                    transform-style: preserve-3d;
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    );
}
