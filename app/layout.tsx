import type { Metadata } from "next";
import { Anton, Caveat, Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { BASE_URL, siteDescription, siteTitle } from "@/lib/projects";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--f-display",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--f-serif",
  display: "swap",
});

const condensed = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--f-cond",
  display: "swap",
});

const hand = Caveat({
  subsets: ["latin"],
  variable: "--f-hand",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  metadataBase: new URL(BASE_URL),
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    url: BASE_URL,
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: siteTitle },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-type="service"
      data-radius="soft"
      className={`${hanken.variable} ${serif.variable} ${condensed.variable} ${hand.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)",
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion')}}catch(_){}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Irgi Febryansyah",
              jobTitle: "UI/UX Designer & Full-Stack Engineer",
              email: "irgifebry2006@gmail.com",
              url: BASE_URL,
              sameAs: [
                "https://github.com/irgifebry",
                "https://www.instagram.com/irgi.syh/",
              ],
              knowsAbout: [
                "UI/UX Design",
                "React",
                "React Native",
                "Android",
                "Figma",
                "Laravel",
                "Network Administration",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
