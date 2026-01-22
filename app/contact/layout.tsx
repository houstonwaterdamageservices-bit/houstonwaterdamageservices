import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
    alternates: { canonical: "https://houstonwaterdamageservices.com/contact" },
    title: "Contact Us | 24/7 Emergency Dispatch Houston",
    description: "Get in touch with our team for emergency services or general inquiries. Call +1 (305) 399-8248 for 24/7 assistance.",
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
