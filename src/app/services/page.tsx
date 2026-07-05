"use client";

import React from "react";
import dynamic from "next/dynamic";
import PageWrapper from "@/components/PageWrapper";
import Link from "next/link";
import FeyCards from "@/components/FeyCards";
import InteractiveHoverButton from "@/components/InteractiveHoverButton";
import BendingGallery from "@/components/BendingGallery";
import IconCloud from "@/components/IconCloud";

// Dynamically import ShapesCanvas to prevent SSR errors
const ShapesCanvas = dynamic(() => import("@/components/canvas/ShapesCanvas"), {
  ssr: false,
});

const galleryItems = [
  { image: "/projects/gaming.png", text: "Interactive Gaming Portals" },
  { image: "/projects/ecommerce.png", text: "Premium E-Commerce Storefronts" },
  { image: "/projects/marketing.png", text: "Creative Marketing Agency Webs" },
  { image: "/projects/cryptoverse.png", text: "Immersive Web3 Environments" },
  { image: "/projects/orion.png", text: "Next-Gen SaaS Analytics Platforms" },
  { image: "/projects/zenith.png", text: "High-Fidelity Product Customizers" },
  { image: "/projects/quantum.png", text: "Secure Enterprise Portals" },
];

const cloudSlugs = [
  "typescript",
  "javascript",
  "react",
  "html5",
  "css3",
  "nodedotjs",
  "nextdotjs",
  "prisma",
  "amazonaws",
  "postgresql",
  "firebase",
  "vercel",
  "docker",
  "git",
  "github",
  "figma",
];

const cloudImages = cloudSlugs.map(
  (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`
);

export default function Services() {
  return (
    <PageWrapper className="services-layout">
      {/* Floating 3D Shapes Background */}
      <div className="services-canvas-bg">
        <ShapesCanvas />
      </div>

      <div className="container" style={{ position: "relative", zIndex: 5 }}>
        {/* Header Block */}
        <div className="section-header" style={{ marginBottom: "20px" }}>
          <span className="section-tag">Agency Solutions</span>
          <h1 className="section-title gradient-text">What We Sell</h1>
          <p>
            Interactive gaming portals, next-gen SaaS analytics dashboards, luxury retail e-commerce, and high-performance agency platforms. Swipe through our capabilities below.
          </p>
        </div>

        {/* Bending Gallery container without borders */}
        <div
          style={{
            position: "relative",
            display: "flex",
            height: "440px",
            width: "100%",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            marginTop: "40px",
            marginBottom: "60px",
          }}
        >
          <BendingGallery
            items={galleryItems}
            bend={2}
            borderRadius={0.16}
            textColor="#ffffff"
          />
        </div>

        {/* Core Technology Stack Section */}
        <div
          className="tech-stack-section"
          style={{
            marginTop: "120px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "50px",
            alignItems: "center",
          }}
        >
          <div>
            <span className="section-tag">Technology Stack</span>
            <h2 className="section-title gradient-text" style={{ fontSize: "2.5rem", marginBottom: "20px" }}>
              Built with Modern Tech
            </h2>
            <p style={{ marginBottom: "30px", fontSize: "1.05rem", lineHeight: 1.6 }}>
              We build premium interfaces leveraging state-of-the-art frameworks and libraries. Our pipeline is fully optimized for fluid animations, responsive structures, fast speeds, and robust server deployments.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", color: "var(--text-muted)", fontSize: "0.95rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ color: "var(--accent-cyan)", fontWeight: "bold" }}>✔</span> Next.js & React 19</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ color: "var(--accent-cyan)", fontWeight: "bold" }}>✔</span> WebGL & Three.js</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ color: "var(--accent-purple)", fontWeight: "bold" }}>✔</span> Tailwind CSS</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ color: "var(--accent-purple)", fontWeight: "bold" }}>✔</span> Docker Containerization</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ color: "var(--accent-magenta)", fontWeight: "bold" }}>✔</span> AWS & Cloud Architecture</div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}><span style={{ color: "var(--accent-magenta)", fontWeight: "bold" }}>✔</span> Prisma & PostgreSQL</div>
            </div>
          </div>
          
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "450px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <IconCloud images={cloudImages} size={380} />
          </div>
        </div>

        {/* FeyCards Concept Showcase */}
        <div style={{ marginTop: "120px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div className="section-header" style={{ marginBottom: "10px" }}>
            <span className="section-tag">Interactive Labs</span>
            <h2 className="section-title gradient-text">Visual Layout Concepts</h2>
            <p>Hover over the cards below to see our dynamic concept fan-out animation.</p>
          </div>
          <FeyCards
            imgSrc={[
              "/projects/cryptoverse.png",
              "/projects/orion.png",
              "/projects/zenith.png",
              "/projects/quantum.png",
              "/projects/cryptoverse.png",
            ]}
            mainImg="/projects/orion.png"
            idleImg="/projects/zenith.png"
          >
            Inspired by the pros. Made for you.
          </FeyCards>
        </div>

        {/* Footer Page CTA */}
        <div style={{ textAlign: "center", marginTop: "80px" }}>
          <Link href="/contact" style={{ display: "inline-flex" }}>
            <InteractiveHoverButton text="Hire Us Today" wide />
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
