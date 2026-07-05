"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

interface Carousel3DProps {
  items: string[];
  width?: number;
  height?: number;
}

export default function Carousel3D({
  items,
  width = 320,
  height = 420,
}: Carousel3DProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const rotation = useMotionValue(0);
  
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startRotation = useRef(0);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Compute adaptive dimensions based on viewport
  const itemWidth = isMobile ? Math.min(width, window.innerWidth - 60) : width;
  const itemHeight = isMobile ? Math.min(height, window.innerHeight - 200) : height;

  const count = items.length;
  const angleStep = 360 / count;
  
  // Calculate cylinder radius based on circle segment trigonometry: r = (w/2) / tan(PI/N)
  const radius = (itemWidth / 2) / Math.tan(Math.PI / count) + (isMobile ? 15 : 30);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
    startRotation.current = rotation.get();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - startX.current;
    // Map drag distance to rotation angle (1px drag = 0.15 degrees)
    rotation.set(startRotation.current + (deltaX * 0.18));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);

    // Snap to the nearest circle segment angle face
    const currentRotation = rotation.get();
    const snappedIdx = Math.round(currentRotation / angleStep);
    
    animate(rotation, snappedIdx * angleStep, {
      type: "spring",
      stiffness: 110,
      damping: 18,
    });

    // Translate snapped rotation to correct array index
    let index = -snappedIdx % count;
    if (index < 0) index += count;
    setActiveIdx(index);
  };

  const rotateTo = (idx: number) => {
    setActiveIdx(idx);
    
    // Find shortest path to rotate
    const currentRotation = rotation.get();
    const currentSnappedIdx = Math.round(currentRotation / angleStep);
    
    // Calculate index offset
    let targetSnappedIdx = currentSnappedIdx;
    let diff = (idx - (-currentSnappedIdx % count) + count) % count;
    
    if (diff > count / 2) {
      diff -= count;
    }
    targetSnappedIdx -= diff;

    animate(rotation, targetSnappedIdx * angleStep, {
      type: "spring",
      stiffness: 110,
      damping: 18,
    });
  };

  return (
    <div
      className="carousel-3d-container"
      style={{
        position: "relative",
        width: "100%",
        height: `${itemHeight + 60}px`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "1200px",
        overflow: "hidden",
        userSelect: "none",
      }}
    >
      <motion.div
        className="carousel-3d-ring"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{
          width: `${itemWidth}px`,
          height: `${itemHeight}px`,
          position: "relative",
          transformStyle: "preserve-3d",
          rotateY: rotation,
          cursor: "grab",
          touchAction: "none",
        }}
        whileTap={{ cursor: "grabbing" }}
      >
        {items.map((item, idx) => {
          const itemAngle = idx * angleStep;
          return (
            <div
              key={idx}
              className="carousel-3d-item glass-panel"
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                left: 0,
                top: 0,
                transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                backfaceVisibility: "hidden",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 25px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 242, 254, 0.03)",
                transition: "opacity 0.4s ease, border-color 0.4s ease",
              }}
            >
              <img
                src={item}
                alt={`built-website-${idx}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  pointerEvents: "none",
                }}
              />
            </div>
          );
        })}
      </motion.div>

      {/* Navigation Indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "10px",
          display: "flex",
          gap: "8px",
          zIndex: 10,
          background: "rgba(3, 0, 20, 0.5)",
          backdropFilter: "blur(10px)",
          padding: "6px 14px",
          borderRadius: "30px",
          border: "1px solid rgba(255, 255, 255, 0.05)",
        }}
      >
        {items.map((_, idx) => (
          <button
            key={idx}
            onClick={() => rotateTo(idx)}
            style={{
              width: activeIdx === idx ? "24px" : "8px",
              height: "8px",
              borderRadius: "4px",
              border: "none",
              background: activeIdx === idx ? "var(--accent-cyan)" : "rgba(255, 255, 255, 0.2)",
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
