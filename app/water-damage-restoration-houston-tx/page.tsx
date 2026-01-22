import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
import ServiceHero from "@/components/services/ServiceHero";
import TrustBadgesRow from "@/components/services/TrustBadgesRow";
import ServiceOverview from "@/components/services/ServiceOverview";
import WhatWeDo from "@/components/services/WhatWeDo";
import OurProcess from "@/components/services/OurProcess";
import PricingFactors from "@/components/services/PricingFactors";
import ServiceAreasList from "@/components/services/ServiceAreasList";
import ServiceReviews from "@/components/services/ServiceReviews";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceEstimateForm from "@/components/services/ServiceEstimateForm";
import RelatedServices from "@/components/services/RelatedServices";
import { FiPhone, FiDroplet, FiWind, FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/water-damage-restoration-houston-tx" },
    title: "Houston Water Damage Restoration | Cleanup, Repair & Remediation",
    description: "Houston Water Damage Restoration services including water removal, cleanup, drying, and repair. Licensed Houston water damage company with 24/7 emergency response.",
    keywords: ["Houston Water Damage Restoration", "Houston water damage services", "Houston water damage cleanup", "Houston water damage repair", "Houston water damage remediation", "Houston water damage company"],
};

export default function WaterDamageRestorationPage() {
    const relatedServices = [
        {
            title: "Emergency Restoration",
            href: "/emergency-restoration-houston",
            description: "24/7 emergency response for all restoration needs",
        },
        {
            title: "Fire Damage Restoration",
            href: "/fire-damage-restoration-houston",
            description: "Smoke, soot, and fire damage cleanup and restoration",
        },
        {
            title: "Mold Removal",
            href: "/mold-removal-houston",
            description: "Safe mold inspection, removal, and prevention services",
        },
        {
            title: "Sewage Cleanup",
            href: "/sewage-cleanup-houston",
            description: "Emergency sewage and black water cleanup services",
        },
        {
            title: "Storm Damage Restoration",
            href: "/storm-damage-restoration-houston",
            description: "Flood and hurricane damage restoration services",
        },
    ];

    const reviews = [
        {
            name: "Jennifer Martinez",
            location: "The Heights, Houston",
            rating: 5,
            text: "Burst pipe flooded our kitchen. They extracted all the water, dried everything out, and prevented mold. Very professional Houston water damage restoration company.",
        },
        {
            name: "David Thompson",
            location: "Pearland, TX",
            rating: 5,
            text: "After a roof leak, they handled the water damage cleanup perfectly. Moisture mapping found hidden water we didn't know about. Saved us from future mold issues.",
        },
        {
            name: "Sarah Johnson",
            location: "Cypress, TX",
            rating: 5,
            text: "Their Houston water damage services were excellent. From extraction to final repairs, everything was done professionally and on time.",
        },
    ];

    const faqs = [
        {
            question: "What is the Houston water damage restoration cost?",
            answer: "Houston water damage restoration cost varies based on the extent of damage, affected area size, water category (clean, gray, or black water), and required services. Minor water damage may cost $1,000-$4,000, while extensive damage can range from $4,000-$10,000+. We provide free estimates and work directly with insurance to help minimize your out-of-pocket costs.",
        },
        {
            question: "How long does water damage drying take?",
            answer: "Structural drying typically takes 3-5 days depending on the extent of water damage, materials affected, and environmental conditions. We use industrial dehumidifiers and air movers to speed up the process while monitoring moisture levels daily.",
        },
        {
            question: "Do you prevent mold during water damage restoration?",
            answer: "Yes, mold prevention is a critical part of our Houston water damage cleanup process. We begin drying within hours to prevent mold growth, use antimicrobial treatments, and ensure all moisture is completely removed. Quick response is key - mold can start growing within 24-48 hours.",
        },
        {
            question: "Will you remove wet carpet and drywall?",
            answer: "Yes, if materials are too damaged to save, we remove and dispose of wet carpet, padding, drywall, insulation, and other affected materials. We can coordinate replacement and repairs as part of our comprehensive Houston water damage repair services.",
        },
        {
            question: "How do you help with insurance claims?",
            answer: "We document all damage with photos and detailed reports, provide itemized estimates, and can communicate directly with your insurance adjuster. Our experience with Houston water damage services means we know exactly what insurance companies require.",
        },
        {
            question: "What's included in water damage remediation?",
            answer: "Our Houston water damage remediation includes water extraction, moisture mapping, structural drying, dehumidification, sanitization, odor control, mold prevention, and coordination of any needed repairs. We handle the entire process from start to finish.",
        },
    ];

    const processSteps = [
        {
            number: "1",
            title: "Call & Dispatch",
            description: "Contact us 24/7. We dispatch immediately and typically arrive within 60-90 minutes.",
            icon: <FiPhone />,
        },
        {
            number: "2",
            title: "Inspection & Assessment",
            description: "Moisture mapping and damage assessment to create a complete restoration plan.",
            icon: <FiDroplet />,
        },
        {
            number: "3",
            title: "Extraction & Drying",
            description: "Powerful water extraction followed by industrial drying and dehumidification.",
            icon: <FiWind />,
        },
        {
            number: "4",
            title: "Repair & Final Check",
            description: "Coordinate repairs, final moisture check, and ensure complete restoration.",
            icon: <FiCheckCircle />,
        },
    ];

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Houston Water Damage Services",
        "image": "https://houstonwaterdamgeservices.com/logo.png",
        "@id": "https://houstonwaterdamgeservices.com/water-damage-restoration-houston-tx",
        "url": "https://houstonwaterdamgeservices.com/water-damage-restoration-houston-tx",
        "telephone": "+13053998248",
        "email": "help@houstonwaterdamgeservices.com",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Houston",
            "addressRegion": "TX",
            "postalCode": "77001",
            "addressCountry": "US"
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59"
        },
        "priceRange": "$$",
        "areaServed": {
            "@type": "City",
            "name": "Houston, TX"
        },
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Water Damage Restoration Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Houston Water Damage Restoration",
                        "description": "Complete water damage restoration including extraction, drying, cleanup, and repair services in Houston, TX"
                    }
                }
            ]
        }
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <Header />

            <ServiceHero
                h1="Houston Water Damage Restoration"
                subheading="Professional water removal, cleanup, drying, repair, and remediation services for Houston homes and businesses. Fast response to minimize damage and prevent mold."
            />

            <TrustBadgesRow />

            <ServiceOverview
                title="Complete Water Damage Restoration Services"
                paragraphs={[
                    "Our Houston water damage restoration services provide complete solutions for water emergencies including burst pipes, roof leaks, appliance failures, and flooding. As a licensed Houston water damage company, we respond quickly with professional equipment and proven techniques to extract water, dry your property, and restore it to pre-loss condition.",
                    "From initial water removal Houston to final repairs, our Houston water damage cleanup process is thorough and efficient. We use advanced moisture detection, industrial-grade extraction equipment, and powerful dehumidifiers to ensure complete drying. Our Houston water damage repair services include coordination with contractors for any reconstruction needs."
                ]}
                bulletPoints={[
                    "24/7 emergency water extraction and removal",
                    "Advanced moisture mapping and detection",
                    "Industrial structural drying and dehumidification",
                    "Complete sanitization and odor elimination",
                    "Mold prevention and antimicrobial treatment",
                    "Full repair coordination from drywall to flooring"
                ]}
                internalLinks={[
                    {
                        text: "mold removal",
                        href: "/mold-removal-houston",
                        keyword: "mold"
                    }
                ]}
            />

            <WhatWeDo
                title="Our Water Damage Services"
                items={[
                    "Emergency water extraction and removal",
                    "Comprehensive moisture mapping",
                    "Structural drying and dehumidification",
                    "Sanitization and odor control",
                    "Minor repair coordination (drywall, flooring)",
                    "Mold prevention treatments"
                ]}
            />

            <OurProcess
                title="Our Water Damage Restoration Process"
                steps={processSteps}
            />

            <PricingFactors
                serviceType="Water Damage Restoration"
                factors={[
                    "Extent and category of water damage (clean, gray, or black water)",
                    "Size of affected area and number of rooms",
                    "Type of materials affected (carpet, hardwood, drywall, etc.)",
                    "Duration of water exposure before mitigation",
                    "Equipment and drying time required",
                    "Necessary repairs and reconstruction"
                ]}
            />

            <ServiceAreasList />

            <ServiceReviews reviews={reviews} />

            <ServiceFAQ faqs={faqs} />

            <ServiceEstimateForm serviceType="Water Damage Restoration" />

            <RelatedServices
                currentService="Water Damage Restoration"
                services={relatedServices}
            />

            <Footer />
        </>
    );
}
