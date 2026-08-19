import React from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/context/language-context";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL("https://andyanh174.dev"),
  title: {
    default: "Hồ Việt Anh (Andy Anh) | Infrastructure & DevOps Engineer",
    template: "%s | Hồ Việt Anh (Andy Anh)",
  },
  description:
    "Portfolio & Control Plane of Hồ Việt Anh (AndyAnh174) — Infrastructure & DevOps Engineer. Bare-metal Proxmox VE (Dual Xeon E5-2680v4 • 196GB RAM), Kubernetes (14+ Microservices), Jenkins Blue/Green CI/CD, 2 Disclosed CVEs.",
  keywords: [
    "Hồ Việt Anh",
    "Andy Anh",
    "AndyAnh174",
    "DevOps Engineer",
    "Infrastructure Engineer",
    "Kubernetes",
    "Proxmox VE",
    "MikroTik RouterOS",
    "Spring Boot",
    "Jenkins CI/CD",
    "Blue Green Deployment",
    "CVE-2026-22706",
    "CVE-2026-47380",
    "HCMUTE",
    "Data Engineering",
  ],
  authors: [{ name: "Hồ Việt Anh (Andy Anh)", url: "https://andyanh174.dev" }],
  creator: "Hồ Việt Anh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://andyanh174.dev",
    title: "Hồ Việt Anh (Andy Anh) | Infrastructure & DevOps Engineer",
    description:
      "Portfolio & Control Plane of Hồ Việt Anh (AndyAnh174) — Infrastructure & DevOps Engineer. Bare-metal Proxmox VE, Kubernetes, Spring Boot 3.5, Jenkins CI/CD, 2 Disclosed CVEs.",
    siteName: "AndyAnh174 Cloud & DevOps Control Plane",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hồ Việt Anh (Andy Anh) | Infrastructure & DevOps Engineer",
    description:
      "Portfolio & Control Plane of Hồ Việt Anh (AndyAnh174) — Infrastructure & DevOps Engineer. Bare-metal Proxmox VE, Kubernetes, Spring Boot 3.5, Jenkins CI/CD, 2 Disclosed CVEs.",
    creator: "@AndyAnh174",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased dark font-sans",
      )}
    >
      <body className="bg-[#030712] text-white min-h-screen selection:bg-emerald-500 selection:text-black">
        <LanguageProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
