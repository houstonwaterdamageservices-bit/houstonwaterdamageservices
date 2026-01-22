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
import { FiPhone, FiSearch, FiTool, FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/emergency-restoration-houston" },
    title: "Emergency Restoration Houston | 24/7 Rapid Response",
    description: "Emergency Restoration Houston provides 24/7 rapid response for water, fire, storm, and sewage emergencies. Licensed team ready to dispatch immediately.",
    keywords: ["Emergency Restoration Houston", "24/7 emergency restoration Houston", "emergency water damage Houston", "emergency flood cleanup Houston", "rapid response restoration Houston"],
};

export default function EmergencyRestorationPage() {
    const relatedServices = [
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
            name: "Michael Torres",
            location: "Memorial, Houston",
            rating: 5,
            text: "Called at 2 AM with a burst pipe emergency. They arrived within 45 minutes and immediately started water extraction. Professional and fast!",
        },
        {
            name: "Lisa Chen",
            location: "Katy, TX",
            rating: 5,
            text: "After Hurricane damage, they responded same day even though they were swamped with calls. Truly 24/7 emergency service.",
        },
        {
            name: "Robert Williams",
            location: "Sugar Land, TX",
            rating: 5,
            text: "Sewage backup on a Sunday night - they came out immediately and handled everything professionally. Can't thank them enough.",
        },
    ];

    const faqs = [
        {
            question: "How quickly can you respond to an emergency?",
            answer: "We dispatch our emergency restoration team immediately upon your call, typically arriving within 60-90 minutes anywhere in the Houston area. For critical emergencies, we often arrive even faster.",
        },
        {
            question: "What should I do first in a water damage emergency?",
            answer: "First, ensure everyone's safety. If safe to do so, shut off the water source and electricity in affected areas. Move valuables to dry areas. Then call us immediately - the faster we respond, the less damage occurs.",
        },
        {
            question: "Do you work with insurance companies?",
            answer: "Yes, we work directly with all major insurance companies. We document everything thoroughly and can help you navigate the claims process to ensure you get the coverage you deserve.",
        },
        {
            question: "What types of emergencies do you handle?",
            answer: "We handle all restoration emergencies including water damage, flooding, fire and smoke damage, storm damage, sewage backups, and mold emergencies. Our team is equipped to handle any situation 24/7.",
        },
        {
            question: "How do emergency estimates work?",
            answer: "We provide free emergency assessments. Our technician will evaluate the damage on-site and provide you with a detailed estimate. For insurance claims, we work directly with your adjuster.",
        },
        {
            question: "Are you available on holidays and weekends?",
            answer: "Yes, we're available 24 hours a day, 7 days a week, 365 days a year including all holidays. Emergencies don't wait for business hours, and neither do we.",
        },
    ];

    const processSteps = [
        {
            number: "1",
            title: "Emergency Call & Dispatch",
            description: "Call us anytime. We dispatch immediately and arrive within 60-90 minutes.",
            icon: <FiPhone />,
        },
        {
            number: "2",
            title: "Safety Assessment",
            description: "We assess the situation, ensure safety, and begin emergency mitigation.",
            icon: <FiSearch />,
        },
        {
            number: "3",
            title: "Emergency Restoration",
            description: "Water extraction, drying, board-up, or other emergency services begin immediately.",
            icon: <FiTool />,
        },
        {
            number: "4",
            title: "Documentation & Follow-up",
            description: "Complete documentation for insurance and schedule any needed repairs.",
            icon: <FiCheckCircle />,
        },
    ];

    // JSON-LD Schema
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Houston Water Damage Services - Emergency Restoration",
        "image": "https://houstonwaterdamgeservices.com/logo.png",
        "@id": "https://houstonwaterdamgeservices.com/emergency-restoration-houston",
        "url": "https://houstonwaterdamgeservices.com/emergency-restoration-houston",
        "telephone": "+13053998248",
        "email": "help@houstonwaterdamgeservices.com",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Houston",
            "addressLocality": "Houston",
            "addressRegion": "TX",
            "postalCode": "77001",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 29.7604,
            "longitude": -95.3698
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59"
        },
        "sameAs": [],
        "priceRange": "$$",
        "areaServed": {
            "@type": "City",
            "name": "Houston, TX"
        },
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Emergency Restoration Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "24/7 Emergency Restoration Houston",
                        "description": "Rapid response emergency restoration for water, fire, storm, and sewage emergencies in Houston"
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
                h1="Emergency Restoration Houston (24/7 Rapid Response)"
                subheading="Fast dispatch for water, storm, sewage, fire, and mold emergencies. Our licensed Houston team responds immediately to minimize damage and begin restoration."
            />

            <TrustBadgesRow />

            <ServiceOverview
                title="24/7 Emergency Restoration Services"
                paragraphs={[
                    "When disaster strikes your Houston property, every minute counts. Our emergency restoration Houston team is available 24/7 to respond to water damage, fire damage, storm damage, sewage backups, and other urgent situations. We dispatch immediately and typically arrive within 60-90 minutes anywhere in the greater Houston area.",
                    "Our rapid response restoration Houston services include immediate water extraction, emergency board-up, temporary protection, and complete damage mitigation. We're equipped with industrial-grade equipment and our technicians are trained to handle any emergency restoration situation safely and effectively."
                ]}
                bulletPoints={[
                    "Available 24 hours a day, 7 days a week, 365 days a year",
                    "Rapid dispatch - typically arrive within 60-90 minutes",
                    "Licensed, insured, and fully equipped emergency teams",
                    "Direct insurance billing and claims assistance",
                    "Complete emergency mitigation and restoration services",
                    "Serving all of Houston and surrounding communities"
                ]}
            />

            <WhatWeDo
                title="Our Emergency Services Include"
                items={[
                    "Immediate dispatch and safety assessment",
                    "Emergency water extraction and removal",
                    "Temporary protection (tarping, board-up)",
                    "Structural drying and dehumidification",
                    "Sanitization and odor control",
                    "Documentation for insurance claims"
                ]}
            />

            <OurProcess
                title="Our Emergency Response Process"
                steps={processSteps}
            />

            <PricingFactors
                serviceType="Emergency Restoration"
                factors={[
                    "Type and severity of emergency (water, fire, storm, etc.)",
                    "Size of affected area and extent of damage",
                    "Time of day and urgency level",
                    "Equipment and materials needed",
                    "Duration of emergency services required",
                    "Additional services like board-up or temporary protection"
                ]}
            />

            <ServiceAreasList />

            <ServiceReviews reviews={reviews} />

            <ServiceFAQ faqs={faqs} />

            <ServiceEstimateForm serviceType="Emergency Restoration" />

            <RelatedServices
                currentService="Emergency Restoration"
                services={relatedServices}
            />

            <Footer />
        </>
    );
}
