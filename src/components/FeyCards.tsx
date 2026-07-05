"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface FeyCardsProps {
  imgSrc: string[];
  mainImg: string;
  idleImg: string;
  children?: React.ReactNode;
  className?: string;
}

export default function FeyCards({
  imgSrc = [],
  mainImg,
  idleImg,
  children,
  className = "",
}: FeyCardsProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Position settings for the fanning cards in the hovered state.
  // We distribute them symmetrically: left-to-right translations and rotations.
  const fanVariants = [
    { x: -140, y: 15, rotate: -22, scale: 0.95 },
    { x: -70, y: -5, rotate: -10, scale: 0.98 },
    { x: 0, y: -20, rotate: 0, scale: 1.05 },
    { x: 70, y: -5, rotate: 10, scale: 0.98 },
    { x: 140, y: 15, rotate: 22, scale: 0.95 },
  ];

  return (
    <div
      className={`fey-cards-container ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        width: "100%",
        height: "420px",
        overflow: "visible",
      }}
    >
      {/* Cards Fan Out Stack */}
      <div
        className="fey-cards-stack"
        style={{
          position: "relative",
          width: "200px",
          height: "260px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {imgSrc.slice(0, 5).map((img, index) => {
          const hoverState = fanVariants[index] || { x: 0, y: 0, rotate: 0, scale: 1 };
          
          return (
            <motion.div
              key={index}
              className="fey-card-item glass-panel"
              initial={{ x: 0, y: 0, rotate: 0, scale: 0.95 }}
              animate={
                isHovered
                  ? hoverState
                  : { x: 0, y: 0, rotate: 0, scale: 0.95, zIndex: 5 - index }
              }
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 14,
                mass: 0.8,
              }}
              style={{
                position: "absolute",
                width: "170px",
                height: "230px",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                boxShadow: "0 10px 25px rgba(0, 0, 0, 0.5)",
                pointerEvents: "none",
              }}
            >
              <img
                src={img}
                alt={`Showcase ${index + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </motion.div>
          );
        })}

        {/* Center / Cover Card (Idle & Main View) */}
        <motion.div
          className="fey-card-cover glass-panel"
          animate={{
            y: isHovered ? -25 : 0,
            scale: isHovered ? 1.08 : 1,
            rotate: isHovered ? 0 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 90,
            damping: 12,
          }}
          style={{
            position: "absolute",
            width: "185px",
            height: "250px",
            borderRadius: "18px",
            overflow: "hidden",
            zIndex: 10,
            border: "1px solid rgba(255, 255, 255, 0.18)",
            boxShadow: "0 15px 35px rgba(0, 0, 0, 0.6)",
          }}
        >
          {/* Main Image shown on Hover */}
          <motion.img
            src={mainImg}
            alt="Main Showcase"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />

          {/* Idle Image shown initially */}
          <motion.img
            src={idleImg}
            alt="Idle Showcase"
            initial={{ opacity: 1 }}
            animate={{ opacity: isHovered ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </motion.div>
      </div>

      {/* Accompanying Title / Subtext */}
      {children && (
        <motion.div
          className="fey-cards-caption"
          animate={{
            y: isHovered ? 5 : 0,
            opacity: isHovered ? 1 : 0.85,
          }}
          transition={{ duration: 0.4 }}
          style={{
            marginTop: "30px",
            fontSize: "1.15rem",
            fontWeight: 600,
            fontFamily: "var(--font-title)",
            textAlign: "center",
            maxWidth: "340px",
            lineHeight: 1.4,
          }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
