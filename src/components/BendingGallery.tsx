"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

interface BendingGalleryItem {
  image: string;
  text: string;
}

interface BendingGalleryProps {
  items: BendingGalleryItem[];
  bend?: number;
  borderRadius?: number;
  textColor?: string;
}

export default function BendingGallery({
  items,
  bend = 2,
  borderRadius = 0.1,
  textColor = "#ffffff",
}: BendingGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1000);
  const [mounted, setMounted] = useState(false);

  // Card dimensions and layout metrics
  const cardWidth = 280;
  const gap = 20;
  const stepWidth = cardWidth + gap;
  const setOffset = items.length * stepWidth; // Width of one full set of items

  // Triple the items array for infinite wrapping: [...Set1, ...Set2, ...Set3]
  const visibleItems = [...items, ...items, ...items];

  // Raw motion value for direct, non-lagging coordinate updates
  const dragX = useMotionValue(-setOffset);

  useEffect(() => {
    setMounted(true);
    if (containerRef.current) {
      setContainerWidth(containerRef.current.clientWidth);
    }
    
    const handleResize = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    // Set initial position to the middle set
    dragX.set(-setOffset);

    // Watch dragX changes to silently warp the slider when crossing set boundaries
    const unsubscribe = dragX.on("change", (latestDragX: number) => {
      // Crossed boundary to the right (into Set 1) -> Warp left into Set 2
      if (latestDragX > -setOffset) {
        dragX.set(latestDragX - setOffset);
      } 
      // Crossed boundary to the left (into Set 3) -> Warp right into Set 2
      else if (latestDragX < -2 * setOffset) {
        dragX.set(latestDragX + setOffset);
      }
    });

    return () => unsubscribe();
  }, [mounted, setOffset, dragX]);

  // Mouse wheel and trackpad scroll handler
  useEffect(() => {
    if (!mounted) return;
    const container = containerRef.current;
    if (!container) return;

    let scrollTimeout: NodeJS.Timeout;

    const handleWheel = (e: WheelEvent) => {
      // Check if mouse is scrolling horizontal or vertical and combine to slide horizontally
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      
      // Ignore tiny touchpad drift/scroll inputs
      if (Math.abs(delta) < 2) return;

      e.preventDefault();
      clearTimeout(scrollTimeout);

      const currentX = dragX.get();
      const nextX = currentX - delta * 0.65; // Balanced velocity multiplier

      // Direct update during scroll for real-time responsiveness
      dragX.set(nextX);

      // Snap to closest card index 120ms after the last scroll wheel tick
      scrollTimeout = setTimeout(() => {
        const snapX = dragX.get();
        const index = Math.round(-snapX / stepWidth);
        
        animate(dragX, -index * stepWidth, {
          type: "spring",
          stiffness: 110,
          damping: 20,
        });
      }, 120);
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
      clearTimeout(scrollTimeout);
    };
  }, [mounted, dragX, stepWidth, setOffset]);

  // Handle direct cursor pan updates
  const handlePan = (e: any, info: any) => {
    dragX.set(dragX.get() + info.delta.x);
  };

  const handlePanEnd = (e: any, info: any) => {
    // Snap cleanly to the nearest card item position on release
    const currentX = dragX.get();
    const index = Math.round(-currentX / stepWidth);
    
    animate(dragX, -index * stepWidth, {
      type: "spring",
      stiffness: 120,
      damping: 20,
    });
  };

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      className="bending-gallery-wrapper"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        perspective: "1000px",
        cursor: "grab",
        userSelect: "none",
        touchAction: "pan-y", // Allow normal vertical page scrolling on mobile, capture horizontal drags
      }}
    >
      <motion.div
        onPan={handlePan}
        onPanEnd={handlePanEnd}
        style={{
          x: dragX,
          display: "flex",
          gap: `${gap}px`,
          paddingLeft: `${(containerWidth - cardWidth) / 2}px`,
          paddingRight: `${(containerWidth - cardWidth) / 2}px`,
          transformStyle: "preserve-3d",
        }}
        whileTap={{ cursor: "grabbing" }}
      >
        {visibleItems.map((item, idx) => {
          return (
            <GalleryCard
              key={idx}
              item={item}
              index={idx}
              dragX={dragX}
              cardWidth={cardWidth}
              gap={gap}
              containerWidth={containerWidth}
              bend={bend}
              borderRadius={borderRadius}
              textColor={textColor}
            />
          );
        })}
      </motion.div>
    </div>
  );
}

function GalleryCard({
  item,
  index,
  dragX,
  cardWidth,
  gap,
  containerWidth,
  bend,
  borderRadius,
  textColor,
}: {
  item: BendingGalleryItem;
  index: number;
  dragX: any;
  cardWidth: number;
  gap: number;
  containerWidth: number;
  bend: number;
  borderRadius: number;
  textColor: string;
}) {
  const initialCenter = index * (cardWidth + gap) + cardWidth / 2;
  const [rotateY, setRotateY] = useState(0);
  const [z, setZ] = useState(0);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const unsubscribe = dragX.on("change", (latestDragX: number) => {
      const viewportCenter = containerWidth / 2;
      const currentCenter = initialCenter + latestDragX;
      const offset = currentCenter - viewportCenter;
      const normalizedOffset = offset / (containerWidth / 2);
      
      // Calculate curve values based on viewport center offset
      const targetRotateY = -normalizedOffset * bend * 16;
      const targetZ = -Math.abs(normalizedOffset) * bend * 40;
      const targetScale = 1 - Math.abs(normalizedOffset) * 0.12;

      setRotateY(targetRotateY);
      setZ(targetZ);
      setScale(targetScale);
    });

    return () => unsubscribe();
  }, [dragX, containerWidth, initialCenter, bend]);

  return (
    <motion.div
      style={{
        width: `${cardWidth}px`,
        height: "350px",
        borderRadius: `${borderRadius * 100}px`,
        overflow: "hidden",
        position: "relative",
        transformStyle: "preserve-3d",
        rotateY: rotateY,
        z: z,
        scale: scale,
        boxShadow: "0 20px 45px rgba(0, 0, 0, 0.7)",
        flexShrink: 0,
        pointerEvents: "none",
        border: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      <img
        src={item.image}
        alt={item.text || `gallery-item-${index}`}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      {item.text && (
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left: "20px",
            right: "20px",
            color: textColor,
            zIndex: 10,
            fontSize: "1.1rem",
            fontWeight: 700,
            textShadow: "0 2px 10px rgba(0,0,0,0.9)",
          }}
        >
          {item.text}
        </div>
      )}
    </motion.div>
  );
}
