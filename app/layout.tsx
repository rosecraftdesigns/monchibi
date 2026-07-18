import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const description =
    "Choose two elemental Monchibis, cheer through automatic battles, help them evolve, and invite every creature into your grove.";

  return {
    metadataBase: new URL(origin),
    title: "Monchibis — Mosslight Hollow",
    description,
    applicationName: "Monchibis",
    icons: {
      icon: "/brand/mosslight-mark.svg",
      apple: "/brand/mosslight-mark.svg",
    },
    openGraph: {
      type: "website",
      url: origin,
      title: "Monchibis — Mosslight Hollow",
      description,
      images: [
        {
          url: `${origin}/og.png`,
          width: 1200,
          height: 630,
          alt: "Cindlet and Ripplet in the enchanted forest of Mosslight Hollow",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Monchibis — Mosslight Hollow",
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#fff4d8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geistSans.variable}>{children}</body>
    </html>
  );
}
