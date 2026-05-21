import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Figtree } from "next/font/google";



export const metadata: Metadata = {
  title: 'Mavira Landscapes | Kolkata\'s Premier Landscaping Architects',
  description: 'Transform your outdoor space with Mavira Landscapes, Kolkata\'s experts in zen gardens, office patios, and architectural water features. 5-star designs.',
  openGraph: {
    "title": "Mavira Landscapes | Kolkata",
    "description": "Expert landscape design and architecture.",
    "siteName": "Mavira Landscapes",
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image"
  },
};

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${figtree.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
