"use client";

import React, { useEffect, useRef, useState } from "react";

interface IconCloudProps {
  images: string[];
  size?: number;
}

interface Icon3D {
  x: number;
  y: number;
  z: number;
  image: HTMLImageElement;
  loaded: boolean;
}

export default function IconCloud({ images, size = 480 }: IconCloudProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loadedImages, setLoadedImages] = useState<HTMLImageElement[]>([]);
  const iconsRef = useRef<Icon3D[]>([]);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isHoveredRef = useRef(false);
  const rotationRef = useRef<{ rx: number; ry: number }>({ rx: 0.005, ry: 0.005 });

  // Pre-load images
  useEffect(() => {
    let active = true;
    const loadedList: HTMLImageElement[] = [];
    let loadedCount = 0;

    images.forEach((url) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = url;
      img.onload = () => {
        if (!active) return;
        loadedList.push(img);
        loadedCount++;
        if (loadedCount === images.length) {
          setLoadedImages(loadedList);
        }
      };
      img.onerror = () => {
        // Fallback for simple-icons loading errors
        if (!active) return;
        loadedCount++;
        if (loadedCount === images.length) {
          setLoadedImages(loadedList);
        }
      };
    });

    return () => {
      active = false;
    };
  }, [images]);

  // Distribute loaded images on a 3D sphere
  useEffect(() => {
    if (loadedImages.length === 0) return;

    const count = loadedImages.length;
    const radius = size * 0.35; // Sphere radius relative to canvas size
    const icons: Icon3D[] = [];

    // Distribute using Fibonacci Golden Spiral
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      const x = Math.sin(phi) * Math.cos(theta) * radius;
      const y = Math.sin(phi) * Math.sin(theta) * radius;
      const z = Math.cos(phi) * radius;

      icons.push({
        x,
        y,
        z,
        image: loadedImages[i],
        loaded: true,
      });
    }

    iconsRef.current = icons;
  }, [loadedImages, size]);

  // Handle canvas loop and rotations
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resizing for high-DPI screens
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const centerX = size / 2;
    const centerY = size / 2;
    const depth = size * 0.8; // Perspective depth parameter

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - centerX;
      const y = e.clientY - rect.top - centerY;
      mouseRef.current = { x, y };
    };

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseenter", handleMouseEnter);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    let animFrameId: number;

    const tick = () => {
      ctx.clearRect(0, 0, size, size);

      // Rotate speed based on hover/mouse offsets
      let rx = rotationRef.current.rx;
      let ry = rotationRef.current.ry;

      if (isHoveredRef.current) {
        // Rotational velocity proportional to mouse displacement from canvas center
        rx = (mouseRef.current.y / centerY) * 0.04;
        ry = -(mouseRef.current.x / centerX) * 0.04;
        
        // Decay to keep movements smooth
        rotationRef.current.rx += (rx - rotationRef.current.rx) * 0.15;
        rotationRef.current.ry += (ry - rotationRef.current.ry) * 0.15;
      } else {
        // Slow default floating rotation when not hovered
        rotationRef.current.rx += (0.003 - rotationRef.current.rx) * 0.1;
        rotationRef.current.ry += (0.003 - rotationRef.current.ry) * 0.1;
      }

      const cosX = Math.cos(rotationRef.current.rx);
      const sinX = Math.sin(rotationRef.current.rx);
      const cosY = Math.cos(rotationRef.current.ry);
      const sinY = Math.sin(rotationRef.current.ry);

      const activeIcons = iconsRef.current;

      // Draw active elements sorted by Z-index (painters algorithm) to keep rendering order correct
      const sortedIcons = [...activeIcons].sort((a, b) => a.z - b.z);

      sortedIcons.forEach((icon) => {
        // 3D rotations on X-axis
        const y1 = icon.y * cosX - icon.z * sinX;
        const z1 = icon.y * sinX + icon.z * cosX;

        // 3D rotations on Y-axis
        const x2 = icon.x * cosY - z1 * sinY;
        const z2 = icon.x * sinY + z1 * cosY;

        // Update raw coordinates
        icon.x = x2;
        icon.y = y1;
        icon.z = z2;

        // Perspective mapping scale calculations
        const scale = depth / (depth - z2);
        const screenX = centerX + x2 * scale;
        const screenY = centerY + y1 * scale;

        // Alpha values based on depth (elements in the back are translucent)
        const alpha = Math.min(1, Math.max(0.12, (z2 + size * 0.4) / (size * 0.8) + 0.2));

        // Draw icon elements
        const iconSize = 36 * scale;
        ctx.save();
        ctx.globalAlpha = alpha;
        
        // Draw round glowing backing panel for styling (fill only, no borders)
        ctx.beginPath();
        ctx.arc(screenX, screenY, iconSize * 0.65, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
        ctx.fill();

        // Render actual SimpleIcon image
        try {
          ctx.drawImage(
            icon.image,
            screenX - iconSize / 2,
            screenY - iconSize / 2,
            iconSize,
            iconSize
          );
        } catch (e) {
          // Catch errors if image context fails
        }
        ctx.restore();
      });

      animFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseenter", handleMouseEnter);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animFrameId);
    };
  }, [size, loadedImages]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          maxWidth: "100%",
          height: "auto",
        }}
      />
    </div>
  );
}
