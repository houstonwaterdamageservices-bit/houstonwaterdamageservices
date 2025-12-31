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
    title: "Storm Damage Restoration Houston | Flood & Water Intrusion Cleanup",
    description: "Storm Damage Restoration Houston provides flood damage cleanup, hurricane damage restoration, and emergency storm water removal. Fast response after Houston storms.",
    keywords: ["Storm Damage Restoration Houston", "flood damage cleanup Houston", "hurricane damage restoration Houston", "water intrusion repair Houston", "emergency storm cleanup Houston"],
};

export default function StormDamageRestorationPage() {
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
            title: "Sewage Cleanup",
            href: "/sewage-cleanup-houston",
            description: "Emergency sewage and black water cleanup services",
        },
    ];

    const reviews = [
        {
            name: "Carlos Hernandez",
            location: "Pasadena, TX",
            rating: 5,
            text: "After Hurricane flooding, they responded immediately and extracted all the water. Professional storm damage restoration Houston team saved our home.",
        },
        {
            name: "Michelle Adams",
            location: "Sugar Land, TX",
            rating: 5,
            text: "Severe storm caused roof damage and flooding. They tarped the roof, removed water, and dried everything. Excellent emergency storm cleanup Houston service.",
        },
        {
            name: "Daniel Kim",
            location: "The Heights, Houston",
            rating: 5,
            text: "Flood damage cleanup was handled perfectly. Fast response, thorough drying, and mold prevention. Very grateful for their hurricane damage restoration expertise.",
        },
    ];

    const faqs = [
        {
            question: "What should I do immediately after flooding?",
            answer: "First, ensure everyone's safety and evacuate if necessary. Don't enter standing water if electricity is on. Document damage with photos for insurance. Then call us immediately for emergency storm cleanup Houston - the faster we respond, the less damage occurs and the lower the risk of mold growth.",
        },
        {
            question: "How quickly does mold start after flooding?",
            answer: "Mold can begin growing within 24-48 hours after flood damage. This is why our storm damage restoration Houston team responds immediately to extract water and begin drying. Quick response is critical to prevent mold growth.",
        },
        {
            question: "How fast can you arrive after a storm?",
            answer: "We provide 24/7 emergency storm cleanup Houston services. Even during major weather events when we're handling multiple calls, we prioritize based on severity and typically arrive within 2-4 hours. We often have crews pre-positioned during hurricane threats.",
        },
        {
            question: "Do you handle insurance documentation for storm damage?",
            answer: "Yes, our flood damage cleanup Houston process includes thorough documentation with photos, moisture readings, and detailed reports. We work directly with insurance adjusters and know exactly what they need for hurricane damage restoration claims.",
        },
        {
            question: "What if my roof is damaged and still leaking?",
            answer: "Our emergency storm cleanup Houston services include temporary protection like tarping and board-up to prevent further water intrusion while permanent repairs are arranged. We can coordinate with roofing contractors for permanent fixes.",
        },
        {
            question: "How long does storm water removal take?",
            answer: "Storm water removal and extraction typically takes 1-2 days depending on the amount of water. Complete structural drying takes an additional 3-5 days. Our hurricane damage restoration Houston team works quickly to minimize disruption.",
        },
    ];

    const processSteps = [
        {
            number: "1",
            title: "Emergency Call",
            description: "Contact us 24/7 for immediate storm damage response.",
            icon: <FiPhone />,
        },
        {
            number: "2",
            title: "Water Removal",
            description: "Emergency water extraction and removal using powerful pumps.",
            icon: <FiDroplet />,
        },
        {
            number: "3",
            title: "Drying & Protection",
            description: "Industrial drying, dehumidification, and temporary protection (tarping).",
            icon: <FiWind />,
        },
        {
            number: "4",
            title: "Restoration Complete",
            description: "Sanitization, mold prevention, and coordination for any needed repairs.",
            icon: <FiCheckCircle />,
        },
    ];

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Houston Water Damage Services - Storm Damage Restoration",
        "image": "https://houstonwaterdamgeservices.com/logo.png",
        "@id": "https://houstonwaterdamgeservices.com/storm-damage-restoration-houston",
        "url": "https://houstonwaterdamgeservices.com/storm-damage-restoration-houston",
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
            "name": "Storm Damage Restoration Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Storm Damage Restoration Houston",
                        "description": "Emergency storm damage restoration, flood cleanup, and hurricane damage services in Houston, TX"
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
                h1="Storm Damage Restoration Houston"
                subheading="Professional flood cleanup, water removal, drying, and restoration after storms and hurricanes. Emergency response available 24/7 throughout Houston."
            />

            <TrustBadgesRow />

            <ServiceOverview
                title="Emergency Storm & Flood Damage Restoration"
                paragraphs={[
                    "Houston storms and hurricanes can cause devastating flood damage. Our storm damage restoration Houston team provides rapid emergency response for flood damage cleanup, water intrusion repair, and complete property restoration. We understand the urgency after severe weather and respond immediately with industrial equipment and experienced crews.",
                    "Our hurricane damage restoration Houston services include emergency storm water removal, structural drying, temporary protection like tarping and board-up, and complete sanitization. We also provide critical mold prevention services since flood damage cleanup must be completed quickly to prevent mold growth within 24-48 hours."
                ]}
                bulletPoints={[
                    "24/7 emergency response during and after storms",
                    "Rapid flood water extraction and removal",
                    "Industrial drying and dehumidification equipment",
                    "Temporary protection (tarping, board-up)",
                    "Complete sanitization and odor control",
                    "Mold prevention and antimicrobial treatment"
                ]}
            />

            <WhatWeDo
                title="Our Storm Damage Services"
                items={[
                    "Emergency water removal and extraction",
                    "Structural drying and dehumidification",
                    "Debris removal when applicable",
                    "Temporary protection (tarp, board-up)",
                    "Sanitization and odor control",
                    "Mold prevention treatments"
                ]}
            />

            <OurProcess
                title="Our Storm Restoration Process"
                steps={processSteps}
            />

            <PricingFactors
                serviceType="Storm Damage Restoration"
                factors={[
                    "Extent of flooding and water damage",
                    "Size of affected area",
                    "Category of water (clean, gray, or contaminated)",
                    "Structural damage and temporary protection needs",
                    "Equipment and drying time required",
                    "Debris removal and disposal needs"
                ]}
            />

            <ServiceAreasList />

            <ServiceReviews reviews={reviews} />

            <ServiceFAQ faqs={faqs} />

            <ServiceEstimateForm serviceType="Storm Damage Restoration" />

            <RelatedServices
                currentService="Storm Damage Restoration"
                services={relatedServices}
            />

            <Footer />
        </>
    );
}
