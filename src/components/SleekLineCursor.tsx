"use client";

import React, { useEffect, useRef, useState } from "react";

interface SleekLineCursorProps {
  friction?: number;
  trails?: number;
  size?: number;
  dampening?: number;
  tension?: number;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function SleekLineCursor({
  friction = 0.5,
  trails = 20,
  size = 12, // Standard cursor line width is thinner (e.g. 10-15px) for a sleek look
  dampening = 0.25,
  tension = 0.98,
}: SleekLineCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const nodesRef = useRef<Node[]>([]);
  const animationFrameIdRef = useRef<number>(0);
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
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize nodes at viewport center
    const initialX = window.innerWidth / 2;
    const initialY = window.innerHeight / 2;
    mouseRef.current = { x: initialX, y: initialY };

    const initialNodes: Node[] = [];
    for (let i = 0; i < trails; i++) {
      initialNodes.push({
        x: initialX,
        y: initialY,
        vx: 0,
        vy: 0,
      });
    }
    nodesRef.current = initialNodes;

    // Track mouse position
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    // Track touch events for mobile compatibility
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    // Animation Loop
    const draw = () => {
      if (!ctx || !canvas) return;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const nodes = nodesRef.current;
      const mouse = mouseRef.current;

      if (nodes.length === 0) return;

      // Update leader node towards mouse position
      const leader = nodes[0];
      leader.x += (mouse.x - leader.x) * dampening;
      leader.y += (mouse.y - leader.y) * dampening;

      // Update follower nodes using spring physics
      for (let i = 1; i < nodes.length; i++) {
        const node = nodes[i];
        const target = nodes[i - 1];

        // Distance vector
        const dx = target.x - node.x;
        const dy = target.y - node.y;

        // Apply spring tension force
        const forceX = dx * tension;
        const forceY = dy * tension;

        // Apply spring dampening
        node.vx += (forceX - node.vx) * dampening;
        node.vy += (forceY - node.vy) * dampening;

        // Apply friction
        node.vx *= friction;
        node.vy *= friction;

        // Update positions
        node.x += node.vx;
        node.y += node.vy;
      }

      // Draw trail segments with diminishing width and glow
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(0, 242, 254, 0.4)";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < nodes.length - 1; i++) {
        const p1 = nodes[i];
        const p2 = nodes[i + 1];

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);

        const ratio = i / nodes.length; // 0 (head) to 1 (tail)
        ctx.lineWidth = size * (1 - ratio);

        // Gradient color transition from Cyan (head) to Purple (tail)
        const r = Math.floor(0 + ratio * 142);
        const g = Math.floor(242 - ratio * (242 - 45));
        const b = Math.floor(254 - ratio * (254 - 226));
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${0.85 * (1 - ratio)})`;

        ctx.stroke();
      }

      animationFrameIdRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      cancelAnimationFrame(animationFrameIdRef.current);
    };
  }, [mounted, friction, trails, size, dampening, tension]);

  if (!mounted) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 99999,
      }}
    />
  );
}
