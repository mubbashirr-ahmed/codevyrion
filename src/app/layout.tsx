import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Codevyrion — Crafting Digital Excellence",
  description:
    "Codevyrion is a premium software company specializing in mobile app development, web applications, AI/ML, intelligent agents, and bespoke digital experiences.",
  keywords: ["mobile app development", "web development", "AI", "machine learning", "Flutter", "React", "software company"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <ClientBody>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ClientBody>
      </body>
    </html>
  );
}