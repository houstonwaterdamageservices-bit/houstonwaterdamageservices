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
import { FiPhone, FiAlertTriangle, FiShield, FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
    title: "Sewage Cleanup Houston | Black Water & Sewer Backup Cleanup",
    description: "Sewage Cleanup Houston provides emergency black water cleanup, sewer backup cleanup, and sanitization services. Safe removal and disinfection 24/7.",
    keywords: ["Sewage Cleanup Houston", "sewer backup cleanup Houston", "toilet overflow cleanup Houston", "black water cleanup Houston", "emergency sewage cleanup Houston"],
};

export default function SewageCleanupPage() {
    const relatedServices = [
        {
            title: "Emergency Restoration",
            href: "/emergency-restoration-houston",
            description: "24/7 emergency response for all restoration needs",
        },
        {
            title: "Water Damage Restoration",
            href: "/water-damage-restoration-houston-tx",
            description: "Complete water extraction, drying, and restoration services",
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
            title: "Storm Damage Restoration",
            href: "/storm-damage-restoration-houston",
            description: "Flood and hurricane damage restoration services",
        },
    ];

    const reviews = [
        {
            name: "Thomas Martinez",
            location: "Midtown, Houston",
            rating: 5,
            text: "Sewer backup in our basement was a nightmare. They responded immediately, removed everything safely, and sanitized completely. Professional sewage cleanup Houston team.",
        },
        {
            name: "Elizabeth Davis",
            location: "Pearland, TX",
            rating: 5,
            text: "Toilet overflow flooded our bathroom. They handled the black water cleanup quickly and thoroughly. No odor, completely sanitized. Excellent service.",
        },
        {
            name: "Christopher Wilson",
            location: "Cypress, TX",
            rating: 5,
            text: "Emergency sewage cleanup Houston at its best. Fast response, professional handling, and complete sanitization. They made a terrible situation manageable.",
        },
    ];

    const faqs = [
        {
            question: "Is it safe to stay in my home during sewage cleanup?",
            answer: "No, sewage contains harmful bacteria and pathogens. We recommend evacuating until our emergency sewage cleanup Houston team has removed contaminated materials and completed initial sanitization. We'll let you know when it's safe to return.",
        },
        {
            question: "What materials need to be removed after sewage backup?",
            answer: "Porous materials that contacted sewage (carpet, padding, drywall, insulation) typically cannot be salvaged and must be removed. Our sewer backup cleanup Houston process includes safe removal and disposal of all contaminated materials.",
        },
        {
            question: "Does insurance cover sewage cleanup?",
            answer: "Coverage varies by policy. Some homeowner policies cover sudden sewer backups, while others require separate sewer backup endorsements. We document everything thoroughly and work with your insurance company to maximize your coverage.",
        },
        {
            question: "How quickly can you respond to sewage emergencies?",
            answer: "We provide 24/7 emergency sewage cleanup Houston services and typically arrive within 60-90 minutes. Sewage emergencies require immediate response to minimize health risks and property damage.",
        },
        {
            question: "How do you sanitize after black water cleanup?",
            answer: "Our black water cleanup Houston process includes removal of contaminated materials, thorough cleaning with EPA-registered disinfectants, antimicrobial application, and complete drying. We ensure all surfaces are properly sanitized.",
        },
        {
            question: "What causes sewer backups?",
            answer: "Common causes include clogged sewer lines, tree root intrusion, broken pipes, heavy rainfall overwhelming the system, or municipal sewer issues. We can help identify the cause and recommend preventive measures.",
        },
    ];

    const processSteps = [
        {
            number: "1",
            title: "Emergency Response",
            description: "Call us immediately. We dispatch our hazmat-trained team right away.",
            icon: <FiPhone />,
        },
        {
            number: "2",
            title: "Hazard Assessment",
            description: "Assess contamination level and safety concerns with proper PPE.",
            icon: <FiAlertTriangle />,
        },
        {
            number: "3",
            title: "Removal & Sanitization",
            description: "Remove contaminated materials and deep clean with disinfectants.",
            icon: <FiShield />,
        },
        {
            number: "4",
            title: "Drying & Final Check",
            description: "Complete drying, odor control, and final sanitization verification.",
            icon: <FiCheckCircle />,
        },
    ];

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Houston Water Damage Services - Sewage Cleanup",
        "image": "https://houstonwaterdamgeservices.com/logo.png",
        "@id": "https://houstonwaterdamgeservices.com/sewage-cleanup-houston",
        "url": "https://houstonwaterdamgeservices.com/sewage-cleanup-houston",
        "telephone": "(713) 555-0199",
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
            "name": "Sewage Cleanup Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Sewage Cleanup Houston",
                        "description": "Emergency sewage cleanup, black water removal, and sanitization services in Houston, TX"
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
                h1="Sewage Cleanup Houston"
                subheading="Safe removal, sanitization, and odor control after sewer backups or toilet overflows. Emergency black water cleanup services available 24/7."
            />

            <TrustBadgesRow />

            <ServiceOverview
                title="Emergency Sewage & Black Water Cleanup"
                paragraphs={[
                    "Sewage cleanup Houston requires immediate professional response due to serious health hazards. Our emergency sewage cleanup Houston team is trained in hazmat protocols and equipped with proper protective equipment to safely handle sewer backup cleanup, toilet overflow cleanup, and black water cleanup situations.",
                    "Black water cleanup Houston is our specialty. We understand the urgency and health risks involved with sewage contamination. Our sewer backup cleanup Houston process includes safe removal of contaminated materials, thorough disinfection, odor elimination, and complete sanitization to ensure your property is safe for occupancy."
                ]}
                bulletPoints={[
                    "24/7 emergency response for sewage emergencies",
                    "Hazmat-trained technicians with proper PPE",
                    "Safe removal of contaminated materials",
                    "Deep cleaning and EPA-registered disinfection",
                    "Complete odor control and elimination",
                    "Guidance on safe re-entry and prevention"
                ]}
            />

            <WhatWeDo
                title="Our Sewage Cleanup Services"
                items={[
                    "Hazard assessment with proper PPE",
                    "Removal of contaminated materials",
                    "Deep cleaning and disinfection",
                    "Odor control and elimination",
                    "Structural drying and dehumidification",
                    "Guidance on safe re-entry"
                ]}
            />

            <OurProcess
                title="Our Sewage Cleanup Process"
                steps={processSteps}
            />

            <PricingFactors
                serviceType="Sewage Cleanup"
                factors={[
                    "Extent of sewage contamination",
                    "Size of affected area",
                    "Type and amount of materials to remove",
                    "Level of sanitization required",
                    "Odor control treatments needed",
                    "Drying time and equipment required"
                ]}
            />

            <ServiceAreasList />

            <ServiceReviews reviews={reviews} />

            <ServiceFAQ faqs={faqs} />

            <ServiceEstimateForm serviceType="Sewage Cleanup" />

            <RelatedServices
                currentService="Sewage Cleanup"
                services={relatedServices}
            />

            <Footer />
        </>
    );
}
