"use client";

import React from "react";
import Spline from "@splinetool/react-spline";

interface SplineSceneProps {
  title?: string;
  subtitle?: string;
  height?: "sm" | "md" | "lg";
  renderOnDemand?: boolean;
}

export default function SplineScene({
  title = "Inspira UI",
  subtitle = "Build spline animations with style.",
  height = "md",
  renderOnDemand = true,
}: SplineSceneProps) {
  const sceneUrl = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";

  // Height configurations mapping
  const heightClasses = {
    sm: "h-80",
    md: "h-[450px]", // Custom height that fits our dashboard layouts nicely
    lg: "h-[650px]",
  };

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-black/40 border border-white/5 backdrop-blur-md ${heightClasses[height]}`}
      style={{
        position: "relative",
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Absolute text header over the 3D scene */}
      {(title || subtitle) && (
        <div
          style={{
            position: "absolute",
            top: "24px",
            left: 0,
            right: 0,
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "0 24px",
            textAlign: "center",
            pointerEvents: "none",
          }}
        >
          {title && (
            <span
              style={{
                fontSize: "2rem",
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "-0.02em",
                textShadow: "0 2px 10px rgba(0,0,0,0.5)",
              }}
            >
              {title}
            </span>
          )}
          {subtitle && (
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 300,
                fontSize: "1rem",
                color: "rgba(255, 255, 255, 0.7)",
                textShadow: "0 2px 8px rgba(0,0,0,0.5)",
              }}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}

      {/* Interactive Spline 3D Scene Viewport */}
      <div
        style={{
          flex: 1,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: "scale(1.45) translateY(35px)", // Magnifies by 45% and shifts down by 35px
          transformOrigin: "center center",
        }}
      >
        <Spline
          scene={sceneUrl}
          renderOnDemand={renderOnDemand}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </div>
  );
}
