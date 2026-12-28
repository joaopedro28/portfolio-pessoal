import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, DM_Sans, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/data/portfolio";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "João Pedro | Desenvolvedor Sênior de E-commerce",
    template: "%s | João Pedro",
  },
  description:
    "Desenvolvedor sênior na Universo E-commerce, com mais de seis anos de experiência em implantação, migração e evolução de lojas virtuais.",
  applicationName: "Portfólio João Pedro",
  authors: [{ name: "João Pedro" }],
  creator: "João Pedro",
  keywords: [
    "João Pedro",
    "desenvolvedor front-end",
    "portfolio",
    "e-commerce",
    "React",
    "Next.js",
    "Shopify",
    "performance",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Portfólio João Pedro",
    title: "João Pedro | Desenvolvedor Sênior de E-commerce",
    description:
      "Desenvolvedor sênior na Universo E-commerce, com mais de seis anos de experiência em implantação, migração e evolução de lojas virtuais.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Portfólio João Pedro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "João Pedro | Desenvolvedor Sênior de E-commerce",
    description:
      "Desenvolvedor sênior na Universo E-commerce, com mais de seis anos de experiência em implantação, migração e evolução de lojas virtuais.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1220",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${dmSans.variable} ${barlowCondensed.variable} ${geistMono.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
