import type { Metadata } from "next";
import Link from "next/link";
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
import { FiPhone, FiShield, FiWind, FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
    title: "Mold Removal Houston | Mold Remediation & Treatment",
    description: "Mold Removal Houston provides safe mold remediation, black mold removal, and mold treatment services. Expert mold inspection and prevention after water damage.",
    keywords: ["Mold Removal Houston", "mold remediation Houston", "black mold removal Houston", "mold inspection Houston", "mold treatment Houston"],
};

export default function MoldRemovalPage() {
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
            name: "Rebecca Taylor",
            location: "Memorial, Houston",
            rating: 5,
            text: "Found black mold in our bathroom after a leak. They contained it, removed everything safely, and treated the area. No mold has returned. Excellent mold removal Houston service.",
        },
        {
            name: "Kevin Brown",
            location: "Spring, TX",
            rating: 5,
            text: "Their mold inspection Houston team found hidden mold we didn't know about. Complete remediation and prevention guidance. Very thorough and professional.",
        },
        {
            name: "Amanda Lee",
            location: "Katy, TX",
            rating: 5,
            text: "After water damage, they prevented mold from starting. Their mold treatment Houston services saved us from a much bigger problem.",
        },
    ];

    const faqs = [
        {
            question: "Is black mold dangerous?",
            answer: "Black mold (Stachybotrys) can produce mycotoxins that may cause health issues, especially for people with allergies, asthma, or compromised immune systems. While not all black mold is toxic, it should always be removed professionally. Our black mold removal Houston services ensure safe removal and disposal.",
        },
        {
            question: "How do you prevent mold from returning?",
            answer: "Mold prevention requires addressing the moisture source. We identify and recommend fixes for leaks, improve ventilation, apply antimicrobial treatments, and ensure complete drying. Our mold remediation Houston process includes prevention guidance to keep mold from returning.",
        },
        {
            question: "Do you test for mold?",
            answer: "Yes, our mold inspection Houston services include visual inspection, moisture mapping, and we can arrange third-party testing if needed. However, if mold is visible, testing is often unnecessary - removal is the priority.",
        },
        {
            question: "How long does mold remediation take?",
            answer: "Mold removal Houston timelines vary based on the extent of growth. Small areas may take 1-2 days, while extensive mold remediation can take 3-7 days. We provide a detailed timeline after our initial inspection.",
        },
        {
            question: "When does mold start growing after water damage?",
            answer: "Mold can begin growing within 24-48 hours after water damage. This is why quick response is critical. If you've had water damage, contact us immediately for <Link href='/water-damage-restoration-houston-tx' className='text-primary-600 underline'>Houston water damage restoration</Link> to prevent mold growth.",
        },
        {
            question: "What's included in mold treatment?",
            answer: "Our mold treatment Houston services include containment setup, HEPA air filtration, safe removal and disposal, antimicrobial application, affected material removal if necessary, and prevention recommendations to address moisture sources.",
        },
    ];

    const processSteps = [
        {
            number: "1",
            title: "Inspection Call",
            description: "Contact us for a thorough mold inspection and moisture assessment.",
            icon: <FiPhone />,
        },
        {
            number: "2",
            title: "Containment",
            description: "Set up containment barriers and negative air pressure when needed.",
            icon: <FiShield />,
        },
        {
            number: "3",
            title: "Safe Removal",
            description: "Remove mold safely using HEPA filtration and proper disposal methods.",
            icon: <FiWind />,
        },
        {
            number: "4",
            title: "Treatment & Prevention",
            description: "Apply antimicrobial treatment and provide prevention guidance.",
            icon: <FiCheckCircle />,
        },
    ];

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Houston Water Damage Services - Mold Removal",
        "image": "https://houstonwaterdamgeservices.com/logo.png",
        "@id": "https://houstonwaterdamgeservices.com/mold-removal-houston",
        "url": "https://houstonwaterdamgeservices.com/mold-removal-houston",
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
            "name": "Mold Removal Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Mold Removal Houston",
                        "description": "Professional mold inspection, removal, remediation, and treatment services in Houston, TX"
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
                h1="Mold Removal Houston"
                subheading="Safe mold inspection, removal, and treatment services. Identify, contain, remove, and prevent mold growth—especially after water damage."
            />

            <TrustBadgesRow />

            <ServiceOverview
                title="Professional Mold Remediation Services"
                paragraphs={[
                    "Mold removal Houston requires professional expertise to ensure safe and complete remediation. Our certified mold remediation Houston team uses proven techniques to identify moisture sources, contain affected areas, safely remove mold, and prevent future growth. Whether you need black mold removal Houston or general mold treatment, we have the experience and equipment to handle it properly.",
                    "Mold often develops after water damage, which is why our mold inspection Houston services include thorough moisture mapping. We frequently work alongside our <a href='/water-damage-restoration-houston-tx' class='text-primary-600 hover:text-primary-700 font-semibold underline'>Houston water damage restoration</a> team to address both the water damage and prevent mold growth before it starts."
                ]}
                bulletPoints={[
                    "Comprehensive mold inspection and testing",
                    "Professional containment and negative air setup",
                    "Safe removal using HEPA filtration",
                    "Antimicrobial treatment and prevention",
                    "Moisture source identification and guidance",
                    "Post-remediation verification"
                ]}
            />

            <WhatWeDo
                title="Our Mold Removal Services"
                items={[
                    "Thorough inspection and moisture source check",
                    "Containment and negative air pressure (when needed)",
                    "Safe removal and proper disposal",
                    "Antimicrobial treatment application",
                    "HEPA air filtration during removal",
                    "Prevention guidance and recommendations"
                ]}
            />

            <OurProcess
                title="Our Mold Remediation Process"
                steps={processSteps}
            />

            <PricingFactors
                serviceType="Mold Removal"
                factors={[
                    "Extent and location of mold growth",
                    "Type of mold and affected materials",
                    "Size of contaminated area",
                    "Containment and air filtration requirements",
                    "Materials that need removal and disposal",
                    "Underlying moisture issues to address"
                ]}
            />

            <ServiceAreasList />

            <ServiceReviews reviews={reviews} />

            <ServiceFAQ faqs={faqs} />

            <ServiceEstimateForm serviceType="Mold Removal" />

            <RelatedServices
                currentService="Mold Removal"
                services={relatedServices}
            />

            <Footer />
        </>
    );
}
