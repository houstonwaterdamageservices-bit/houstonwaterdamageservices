import type { Metadata } from "next";
import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import QuickIntro from "@/components/home/QuickIntro";
import ServicesGrid from "@/components/home/ServicesGrid";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ServiceAreas from "@/components/home/ServiceAreas";
import Reviews from "@/components/home/Reviews";
import FAQ from "@/components/home/FAQ";
import EstimateForm from "@/components/home/EstimateForm";
import ContactWedge from "@/components/home/ContactWedge";

import Footer from "@/components/home/Footer";
import MobileStickyBar from "@/components/home/MobileStickyBar";

export const metadata: Metadata = {
    title: "Houston Water Damage Restoration | 24/7 Emergency Cleanup",
    description:
        "Need immediate help? Our certified experts provide fast Houston water damage restoration. We arrive in 60 mins to extract water & prevent mold. Get a free inspection.",

    openGraph: {
        title: "Houston Water Damage Restoration | 24/7 Emergency Cleanup",
        description:
            "Need immediate help? Our certified experts provide fast Houston water damage restoration. We arrive in 60 mins to extract water & prevent mold. Get a free inspection.",
        type: "website",
        locale: "en_US",
        siteName: "Houston Water Damage Services",
        images: [
            {
                url: "https://houstonwaterdamgeservices.com/images/logo.png",
                width: 1200,
                height: 630,
                alt: "Houston Water Damage Services",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Houston Water Damage Restoration | 24/7 Emergency Cleanup",
        description:
            "Need immediate help? Our certified experts provide fast Houston water damage restoration. We arrive in 60 mins to extract water & prevent mold. Get a free inspection.",
    },
    alternates: {
        canonical: "https://houstonwaterdamgeservices.com/",
    },
};

export default function Home() {
    // JSON-LD Schema for LocalBusiness
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Houston Water Damage Services",
        image: "https://houstonwaterdamgeservices.com/images/logo.png",
        "@id": "https://houstonwaterdamgeservices.com",
        url: "https://houstonwaterdamgeservices.com",
        telephone: "+13053998248",
        email: "help@houstonwaterdamgeservices.com",
        address: {
            "@type": "PostalAddress",
            addressLocality: "Houston",
            addressRegion: "TX",
            postalCode: "77001",
            addressCountry: "US",
        },
        geo: {
            "@type": "GeoCoordinates",
            latitude: 29.7604,
            longitude: -95.3698,
        },
        areaServed: {
            "@type": "City",
            name: "Houston, TX",
        },
        openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
        },
        priceRange: "$$",
        description:
            "Professional Houston water damage services available 24/7, including cleanup, repair, remediation, mold removal, and full restoration.",
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Water Damage Restoration Services",
            itemListElement: [
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Emergency Water Damage Restoration",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Water Damage Cleanup",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Mold Removal",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Fire Damage Restoration",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Sewage Cleanup",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Storm Damage Restoration",
                    },
                },
            ],
        },
    };

    return (
        <>
            <ContactWedge />
            {/* JSON-LD Schema */}
            {/* JSON-LD Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Header */}
            <Header />

            {/* Main Content */}
            <main>
                <Hero />
                <QuickIntro />
                <ServicesGrid />
                <HowItWorks />
                <WhyChooseUs />
                <ServiceAreas />
                <Reviews />

                <FAQ />
                <EstimateForm />


            </main>

            {/* Footer */}
            <Footer />

            {/* Mobile Sticky Bar */}
            <MobileStickyBar />
        </>
    );
}
