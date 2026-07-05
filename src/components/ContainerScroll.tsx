"use client";

import React, { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

interface ContainerScrollProps {
  titleComponent: React.ReactNode;
  children: React.ReactNode;
}

export default function ContainerScroll({
  titleComponent,
  children,
}: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Smoother mappings for rotation and scale to prevent long empty scrolling gaps
  const rotate = useTransform(scrollYProgress, [0.1, 0.55], [20, 0]);
  const scale = useTransform(scrollYProgress, [0.1, 0.55], isMobile ? [0.85, 0.95] : [1.06, 1]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.3], [0.6, 1]);
  const translate = useTransform(scrollYProgress, [0.1, 0.5], [40, 0]);

  return (
    <div
      ref={containerRef}
      className="container-scroll-wrapper"
      style={{
        height: isMobile ? "35rem" : "55rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        width: "100%",
        padding: "40px 0",
        margin: "0 auto",
        overflow: "hidden",
      }}
    >
      <div
        className="container-scroll-inner"
        style={{
          width: "100%",
          position: "relative",
          perspective: "1200px",
        }}
      >
        {/* Header Title Section */}
        <motion.div
          style={{
            translateY: translate,
            opacity: opacity,
          }}
          className="container-scroll-header"
        >
          {titleComponent}
        </motion.div>

        {/* 3D Rotating Device Frame Card */}
        <motion.div
          style={{
            rotateX: rotate,
            scale: scale,
            boxShadow:
              "0 20px 50px rgba(0, 0, 0, 0.7), 0 0 120px rgba(0, 242, 254, 0.08)",
            transformStyle: "preserve-3d",
          }}
          className="container-scroll-card glass-panel"
        >
          <div className="container-scroll-card-inner">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
