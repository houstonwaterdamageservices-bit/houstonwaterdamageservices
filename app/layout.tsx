import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Houston Water Damage Services",
    description: "Professional water damage restoration services in Houston, TX",
    icons: {
        icon: "/logo/favicon.io",
        shortcut: "/logo/favicon.io",
        apple: "/logo/favicon.io",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>{children}</body>
        </html>
    );
}
