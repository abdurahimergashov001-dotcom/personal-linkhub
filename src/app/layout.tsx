import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Link Hub | Personal Resources",
    description: "All my digital assets and social links in one place.",
    openGraph: {
        title: "Link Hub | Personal Resources",
        description: "All my digital assets and social links in one place.",
        images: ["https://api.dicebear.com/7.x/avataaars/svg?seed=Antigravity"],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Link Hub | Personal Resources",
        description: "All my digital assets and social links in one place.",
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
