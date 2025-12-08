import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NuqsAdapter } from "nuqs/adapters/next";
import "./globals.css";

import { TRPCReactProvider } from "@/trpc/client";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: "Actiq AI",
        template: "%s | Actiq AI",
    },
    description: "AI-powered meeting platform with intelligent voice agents. Transform your meetings into actionable insights with automated summaries, tasks, and integrations.",
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://actiq.ai"),
    keywords: ["AI meetings", "meeting summaries", "voice agents", "productivity", "Actiq AI", "automated notes", "transcription", "enterprise AI"],
    authors: [{ name: "Actiq AI Team" }],
    creator: "Actiq AI",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "/",
        title: "Actiq AI - Intelligent Meeting Assistant",
        description: "Transform your meetings into actionable insights with Actiq AI. Automated summaries, task extraction, and seamless integrations.",
        siteName: "Actiq AI",
        images: [
            {
                url: "/actiqai.png",
                width: 1200,
                height: 630,
                alt: "Actiq AI",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Actiq AI - Intelligent Meeting Assistant",
        description: "Transform your meetings into actionable insights with Actiq AI.",
        images: ["/actiqai.png"],
        creator: "@actiqai",
    },
    icons: {
        icon: "/actiqai.png",
        shortcut: "/actiqai.png",
        apple: "/actiqai.png",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    alternates: {
        canonical: "/",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <NuqsAdapter>
            <TRPCReactProvider>
                <html lang="en">
                    <body className={`${inter.className} antialiased`}>
                        <script
                            type="application/ld+json"
                            dangerouslySetInnerHTML={{
                                __html: JSON.stringify({
                                    "@context": "https://schema.org",
                                    "@type": "Organization",
                                    name: "Actiq AI",
                                    url: process.env.NEXT_PUBLIC_APP_URL || "https://actiq.ai",
                                    logo: `${process.env.NEXT_PUBLIC_APP_URL || "https://actiq.ai"}/actiqai.png`,
                                    sameAs: [
                                        "https://twitter.com/actiqai",
                                        "https://linkedin.com/company/actiqai",
                                    ],
                                    description:
                                        "AI-powered meeting platform with intelligent voice agents.",
                                }),
                            }}
                        />
                        <Toaster />
                        {children}
                    </body>
                </html>
            </TRPCReactProvider>
        </NuqsAdapter>
    );
}