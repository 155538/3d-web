"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap, ShieldCheck } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";
import InteractiveHoverButton from "@/components/InteractiveHoverButton";
import Vortex from "@/components/Vortex";

// Dynamically import Canvas component to prevent SSR compilation errors
const SplineScene = dynamic(() => import("@/components/SplineScene"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "450px",
        color: "var(--text-muted)",
        fontSize: "0.95rem",
        fontFamily: "var(--font-title)",
        letterSpacing: "0.05em",
        background: "rgba(255, 255, 255, 0.02)",
        borderRadius: "12px",
        border: "1px solid rgba(255, 255, 255, 0.05)",
      }}
    >
      LOADING 3D SPLINE SCENE...
    </div>
  ),
});

export default function Home() {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="container hero-section">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-tag">
            <Sparkles size={14} /> Immersive Digital Agency
          </div>
          <h1 className="hero-title">
            Future-Proofing Your <br />
            <span className="gradient-text">Digital Presence</span>
          </h1>
          <p className="hero-desc">
            We build state-of-the-art interactive 3D web solutions, merging cutting-edge WebGL technology with premium next-gen software engineering to elevate your brand.
          </p>
          <div className="hero-actions" style={{ alignItems: "center" }}>
            <Link href="/services" style={{ display: "inline-flex" }}>
              <InteractiveHoverButton text="Explore Services" wide />
            </Link>
            <Link href="/contact" style={{ display: "inline-flex" }}>
              <InteractiveHoverButton text="Get in Touch" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="hero-canvas"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{ width: "100%" }}
        >
          <SplineScene
            title=""
            subtitle=""
            height="lg"
          />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container stats-grid">
          <motion.div
            className="stat-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="stat-number">99%</span>
            <span className="stat-label">Client Satisfaction</span>
          </motion.div>
          <motion.div
            className="stat-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="stat-number">150+</span>
            <span className="stat-label">Websites Delivered</span>
          </motion.div>
          <motion.div
            className="stat-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="stat-number">4.9★</span>
            <span className="stat-label">Rating on Clutch</span>
          </motion.div>
          <motion.div
            className="stat-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <span className="stat-number">10x</span>
            <span className="stat-label">Performance Boost</span>
          </motion.div>
        </div>
      </section>

      {/* Pitch / Highlights Section */}
      <section className="pitch-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title">Elevating the Web Experience</h2>
            <p>We combine visual brilliance with high performance to make your brand stand out.</p>
          </div>

          <div className="pitch-grid">
            <motion.div
              className="pitch-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -6 }}
            >
              <div className="pitch-icon-wrapper">
                <Sparkles size={20} />
              </div>
              <h3 className="pitch-card-title">Interactive 3D Visuals</h3>
              <p>
                We capture your audience's attention instantly using lightweight, responsive, and stunning WebGL 3D elements.
              </p>
            </motion.div>

            <motion.div
              className="pitch-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -6 }}
            >
              <div className="pitch-icon-wrapper">
                <Zap size={20} />
              </div>
              <h3 className="pitch-card-title">Blazing Fast Speeds</h3>
              <p>
                We optimize load times with static site generation, server-side caching, and image compression for instant page speeds.
              </p>
            </motion.div>

            <motion.div
              className="pitch-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -6 }}
            >
              <div className="pitch-icon-wrapper">
                <ShieldCheck size={20} />
              </div>
              <h3 className="pitch-card-title">Robust Scalability</h3>
              <p>
                We build on modern structures like Next.js, allowing your website to seamlessly scale as your agency grows.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vortex CTA Section */}
      <section style={{ padding: "40px 0 100px 0" }}>
        <div className="container">
          <div className="glass-panel" style={{ overflow: "hidden", height: "400px", borderRadius: "24px", position: "relative" }}>
            <Vortex
              particleCount={400}
              baseHue={200}
              backgroundColor="#030014"
              className="flex size-full flex-col items-center justify-center px-6"
            >
              <h2 className="section-title gradient-text" style={{ fontSize: "2.8rem", textAlign: "center", marginBottom: "16px" }}>
                Ready to build something epic?
              </h2>
              <p style={{ textAlign: "center", maxWidth: "550px", marginBottom: "30px", fontSize: "1.05rem" }}>
                We translate your custom design concepts into highly interactive, responsive, and performance-optimized 3D websites.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
                <Link href="/contact">
                  <InteractiveHoverButton text="Get Started" wide />
                </Link>
                <Link href="/portfolio">
                  <InteractiveHoverButton text="Explore Works" />
                </Link>
              </div>
            </Vortex>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
