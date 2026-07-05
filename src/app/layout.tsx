import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SleekLineCursor from "@/components/SleekLineCursor";
import ParticlesBg from "@/components/ParticlesBg";

export const metadata: Metadata = {
  title: "3D Studio Agency | Next-Gen Web Solutions",
  description: "We design and build immersive 3D websites, high-performing SaaS applications, and state-of-the-art web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SleekLineCursor />
        {/* Fixed Global Particle Backdrop */}
        <ParticlesBg
          className="global-particles"
          quantity={120}
          color="#ffffff"
          staticity={30}
          refresh
        />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
