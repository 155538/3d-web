"use client";

import React, { useEffect, useRef, useState } from "react";

interface VortexProps {
  particleCount?: number;
  rangeY?: number;
  baseHue?: number;
  baseSpeed?: number;
  rangeSpeed?: number;
  baseRadius?: number;
  rangeRadius?: number;
  backgroundColor?: string;
  children?: React.ReactNode;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: number;
  alpha: number;
  life: number;
  maxLife: number;
}

export default function Vortex({
  particleCount = 500, // Reduced slightly from 700 to guarantee 60fps performance on mobile
  rangeY = 100,
  baseHue = 220,
  baseSpeed = 0.2,
  rangeSpeed = 1.2,
  baseRadius = 1,
  rangeRadius = 2,
  backgroundColor = "#030014", // Deep cosmic dark theme matches the site
  children,
  className = "",
}: VortexProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameIdRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.parentElement?.clientWidth ? canvas.parentElement.clientWidth * dpr : window.innerWidth * dpr;
      canvas.height = canvas.parentElement?.clientHeight ? canvas.parentElement.clientHeight * dpr : window.innerHeight * dpr;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize particles
    const particles: Particle[] = [];
    const width = canvas.width / (window.devicePixelRatio || 1);
    const height = canvas.height / (window.devicePixelRatio || 1);
    const centerX = width / 2;
    const centerY = height / 2;

    const createParticle = (init = false): Particle => {
      // If initializing, scatter randomly across canvas. Otherwise, spawn near center/edges
      const angle = Math.random() * Math.PI * 2;
      const distance = init
        ? Math.random() * Math.max(width, height) * 0.5
        : Math.random() * 50 + 20;

      return {
        x: centerX + Math.cos(angle) * distance,
        y: centerY + Math.sin(angle) * distance + (Math.random() - 0.5) * rangeY,
        vx: 0,
        vy: 0,
        radius: baseRadius + Math.random() * rangeRadius,
        hue: baseHue + (Math.random() - 0.5) * 40,
        alpha: 0,
        life: 0,
        maxLife: 200 + Math.random() * 300,
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle(true));
    }
    particlesRef.current = particles;

    let elapsed = 0;

    // Animation loop
    const animate = () => {
      if (!ctx || !canvas) return;

      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      const cX = w / 2;
      const cY = h / 2;

      // Motion blur background overlay (draws semi-transparent black rectangle)
      ctx.fillStyle = `${backgroundColor}22`; // Hex transparent overlay (approx 0.13 opacity)
      ctx.fillRect(0, 0, w, h);

      elapsed += 0.005;
      const activeParticles = particlesRef.current;

      for (let i = 0; i < activeParticles.length; i++) {
        const p = activeParticles[i];
        p.life++;

        if (p.life >= p.maxLife) {
          activeParticles[i] = createParticle(false);
          continue;
        }

        // Fade in initially, then fade out near end of life
        if (p.life < 50) {
          p.alpha = p.life / 50;
        } else if (p.life > p.maxLife - 50) {
          p.alpha = (p.maxLife - p.life) / 50;
        } else {
          p.alpha = 1;
        }

        // Calculate vector from center
        const dx = p.x - cX;
        const dy = p.y - cY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx);

        // Perpendicular swirl velocity
        const speed = baseSpeed + (1 - distance / Math.max(w, h)) * rangeSpeed;
        p.vx = -Math.sin(angle) * speed;
        p.vy = Math.cos(angle) * speed;

        // Subtle pull toward center
        const pull = 0.05;
        p.vx -= (dx / distance) * pull;
        p.vy -= (dy / distance) * pull;

        // Waves turbulence (Simulating Noise using sine waves)
        const wave = Math.sin(distance * 0.02 - elapsed * 10) * 0.25;
        p.x += p.vx + Math.cos(angle) * wave;
        p.y += p.vy + Math.sin(angle) * wave;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        
        // Dynamic shifting color gradient hue based on distance
        const dynamicHue = p.hue + Math.sin(elapsed + distance * 0.01) * 30;
        ctx.fillStyle = `hsla(${dynamicHue}, 85%, 65%, ${p.alpha * 0.75})`;
        ctx.shadowBlur = p.radius * 2;
        ctx.shadowColor = `hsla(${dynamicHue}, 85%, 65%, 0.3)`;
        ctx.fill();
      }

      // Reset shadow blur for other drawing operations
      ctx.shadowBlur = 0;

      animationFrameIdRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameIdRef.current);
    };
  }, [mounted, particleCount, rangeY, baseHue, baseSpeed, rangeSpeed, baseRadius, rangeRadius, backgroundColor]);

  if (!mounted) return null;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
      }}
      className={className}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </div>
  );
}
