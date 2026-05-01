import type { Metadata } from "next";
import { Noto_Sans_Telugu } from "next/font/google";
import React from "react";
import "./globals.css";

const notoSansTelugu = Noto_Sans_Telugu({
    subsets: ["telugu"],
    variable: "--font-noto-sans-telugu",
});

export const metadata: Metadata = {
    title: "RJR Herbal Hospitals - Telugu",
    description: "Advanced Siddha, Ayurveda & Herbal Treatments",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="te">
            <body className={`${notoSansTelugu.className} ${notoSansTelugu.variable}`}>
                {children}
            </body>
        </html>
    );
}
