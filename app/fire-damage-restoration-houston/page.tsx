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
import { FiPhone, FiShield, FiWind, FiCheckCircle } from "react-icons/fi";

export const metadata: Metadata = {
    title: "Fire Damage Restoration Houston | Smoke & Soot Cleanup",
    description: "Fire Damage Restoration Houston provides smoke damage cleanup, soot removal, and odor elimination. Expert fire and water damage restoration services.",
    keywords: ["Fire Damage Restoration Houston", "smoke damage cleanup Houston", "soot removal Houston", "fire and water damage restoration Houston", "odor removal after fire Houston"],
};

export default function FireDamageRestorationPage() {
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
            name: "Patricia Anderson",
            location: "Montrose, Houston",
            rating: 5,
            text: "Kitchen fire left smoke damage throughout our home. They removed all soot, eliminated the smoke odor completely, and restored everything. Excellent fire damage restoration Houston service.",
        },
        {
            name: "James Wilson",
            location: "West University, Houston",
            rating: 5,
            text: "After a small electrical fire, the smoke damage was extensive. Their team cleaned everything thoroughly and the odor is completely gone. Very professional.",
        },
        {
            name: "Maria Rodriguez",
            location: "Galleria, Houston",
            rating: 5,
            text: "They handled both the fire damage and water damage from the sprinklers. Complete restoration from start to finish. Highly recommend!",
        },
    ];

    const faqs = [
        {
            question: "Can smoke odor be completely removed?",
            answer: "Yes, with professional smoke damage cleanup Houston techniques, smoke odor can be completely eliminated. We use thermal fogging, ozone treatment, and specialized cleaning agents to neutralize odors at the molecular level, not just mask them.",
        },
        {
            question: "How long does fire damage cleanup take?",
            answer: "Fire damage restoration Houston timelines vary based on the extent of damage. Minor smoke damage cleanup may take 3-5 days, while extensive fire and water damage restoration can take 2-4 weeks. We provide a detailed timeline after our initial assessment.",
        },
        {
            question: "What should I do immediately after a fire?",
            answer: "First, ensure everyone is safe and the fire department has cleared the property. Don't enter until it's safe. Contact your insurance company and us immediately. Avoid cleaning anything yourself as improper techniques can set smoke damage permanently.",
        },
        {
            question: "How do you document fire damage for insurance?",
            answer: "We photograph all damage, create detailed inventory lists, document all affected materials, and provide comprehensive estimates. Our experience with fire damage restoration Houston means we know exactly what insurance companies require for claims.",
        },
        {
            question: "Do you handle water damage from firefighting?",
            answer: "Yes, our fire and water damage restoration Houston services address both issues. Firefighting efforts often cause significant water damage, so we extract water, dry the structure, and handle both fire and water restoration simultaneously.",
        },
        {
            question: "What's included in soot removal?",
            answer: "Our soot removal Houston services include HEPA vacuuming, dry sponge cleaning, chemical sponge treatment, and specialized cleaning solutions for different surfaces. We clean walls, ceilings, contents, HVAC systems, and all affected areas.",
        },
    ];

    const processSteps = [
        {
            number: "1",
            title: "Emergency Contact",
            description: "Call us immediately. We respond 24/7 to fire damage emergencies.",
            icon: <FiPhone />,
        },
        {
            number: "2",
            title: "Safety Assessment",
            description: "Inspect structural safety and assess extent of fire, smoke, and water damage.",
            icon: <FiShield />,
        },
        {
            number: "3",
            title: "Cleanup & Restoration",
            description: "Soot removal, smoke cleanup, odor elimination, and water damage mitigation.",
            icon: <FiWind />,
        },
        {
            number: "4",
            title: "Final Restoration",
            description: "Contents cleaning, repairs coordination, and final odor check.",
            icon: <FiCheckCircle />,
        },
    ];

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Houston Water Damage Services - Fire Damage Restoration",
        "image": "https://houstonwaterdamgeservices.com/logo.png",
        "@id": "https://houstonwaterdamgeservices.com/fire-damage-restoration-houston",
        "url": "https://houstonwaterdamgeservices.com/fire-damage-restoration-houston",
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
            "name": "Fire Damage Restoration Services",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Fire Damage Restoration Houston",
                        "description": "Complete fire damage restoration including smoke cleanup, soot removal, and odor elimination in Houston"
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
                h1="Fire Damage Restoration Houston"
                subheading="Professional smoke, soot, and odor cleanup after fire incidents. Complete fire and water damage restoration for Houston homes and businesses."
            />

            <TrustBadgesRow />

            <ServiceOverview
                title="Professional Fire & Smoke Damage Restoration"
                paragraphs={[
                    "Fire damage extends far beyond visible flames. Smoke damage cleanup Houston requires specialized knowledge and equipment to properly remove soot, eliminate odors, and restore your property. Our fire damage restoration Houston team responds quickly to assess damage and begin the restoration process.",
                    "Whether you need soot removal Houston services, complete smoke damage cleanup, or odor removal after fire Houston incidents, we have the expertise and equipment to handle it. We also address any fire and water damage restoration needs, as firefighting efforts often cause significant water damage that must be mitigated simultaneously."
                ]}
                bulletPoints={[
                    "24/7 emergency fire damage response",
                    "Complete soot and smoke residue removal",
                    "Advanced odor neutralization techniques",
                    "HEPA air filtration and cleaning",
                    "Contents cleaning and restoration when possible",
                    "Coordination for rebuild and repairs"
                ]}
            />

            <WhatWeDo
                title="Our Fire Damage Services"
                items={[
                    "Safety assessment and structural evaluation",
                    "Soot and smoke residue removal",
                    "Odor neutralization and elimination",
                    "HEPA air filtration and purification",
                    "Contents cleaning when salvageable",
                    "Coordination for rebuild/repairs",
                    "Water damage mitigation from firefighting"
                ]}
            />

            <OurProcess
                title="Our Fire Damage Restoration Process"
                steps={processSteps}
            />

            <PricingFactors
                serviceType="Fire Damage Restoration"
                factors={[
                    "Extent of fire, smoke, and soot damage",
                    "Size of affected area",
                    "Type of materials affected",
                    "Severity of odor and required treatments",
                    "Contents cleaning and restoration needs",
                    "Water damage from firefighting efforts"
                ]}
            />

            <ServiceAreasList />

            <ServiceReviews reviews={reviews} />

            <ServiceFAQ faqs={faqs} />

            <ServiceEstimateForm serviceType="Fire Damage Restoration" />

            <RelatedServices
                currentService="Fire Damage Restoration"
                services={relatedServices}
            />

            <Footer />
        </>
    );
}
