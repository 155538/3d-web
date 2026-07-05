"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import FeyCards from "@/components/FeyCards";
import ContainerScroll from "@/components/ContainerScroll";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  link: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Cryptoverse Platform",
    category: "Immersive 3D Webs",
    image: "url('/projects/cryptoverse.png')",
    link: "#",
  },
  {
    id: 2,
    title: "Orion Analytics Dashboard",
    category: "Next-Gen SaaS",
    image: "url('/projects/orion.png')",
    link: "#",
  },
  {
    id: 3,
    title: "Zenith Wearable eCommerce",
    category: "Premium E-Commerce",
    image: "url('/projects/zenith.png')",
    link: "#",
  },
  {
    id: 4,
    title: "Quantum Portal Interface",
    category: "Custom Portals",
    image: "url('/projects/quantum.png')",
    link: "#",
  },
];

function TiltCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Use Framer Motion values for the 3D tilt effect
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useTransform(y, [0, 1], [10, -10]);
  const rotateY = useTransform(x, [0, 1], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative mouse position from 0 to 1
    const mouseX = (e.clientX - rect.left) / width;
    const mouseY = (e.clientY - rect.top) / height;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="project-card"
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div
        className="project-card-bg"
        style={{
          background: project.image,
        }}
      />
      <div className="project-card-inner" style={{ transform: "translateZ(25px)" }}>
        <span className="project-category">{project.category}</span>
        <h3 className="project-title">{project.title}</h3>
        <a href={project.link} className="project-link">
          Explore Case Study <ArrowUpRight size={16} />
        </a>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  return (
    <PageWrapper className="portfolio-layout">
      <div className="container">
        {/* Scroll Driven Showcase Hero */}
        <div style={{ marginTop: "-20px", marginBottom: "40px" }}>
          <ContainerScroll
            titleComponent={
              <h1 style={{ fontSize: "2rem", fontWeight: 600, color: "#ffffff", textAlign: "center" }}>
                <span className="hero-tag" style={{ margin: "0 auto 16px auto", display: "inline-flex" }}>
                  <Sparkles size={12} /> Concept Laboratory
                </span>
                We turn designs into <br />
                <span className="gradient-text" style={{ fontSize: "4.5rem", fontWeight: 800, lineHeight: 1.1 }}>
                  Immersive Webs
                </span>
              </h1>
            }
          >
            <img
              src="/projects/orion.png"
              alt="featured 3d concept prototype showcase"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
              }}
              draggable={false}
            />
          </ContainerScroll>
        </div>

        {/* Case Studies Section */}
        <div style={{ marginTop: "60px", marginBottom: "40px" }}>
          <div className="section-header">
            <span className="section-tag">Case Studies</span>
            <h2 className="section-title gradient-text">Featured Work</h2>
            <p>Explore some of our state-of-the-art developments, combining aesthetic details and performance.</p>
          </div>

          <div className="portfolio-grid">
            {projects.map((project) => (
              <TiltCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Concept Showcase Cards */}
        <div style={{ marginTop: "120px", marginBottom: "40px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div className="section-header">
            <span className="section-tag">Interactive Gallery</span>
            <h2 className="section-title gradient-text">Design Concept Lab</h2>
            <p>Hover over the stack below to explore high-fidelity layout concepts in action.</p>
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
      </div>
    </PageWrapper>
  );
}
