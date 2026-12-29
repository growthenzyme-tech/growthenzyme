"use client";

import { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isLime: boolean;
}

/**
 * Interactive cursor-reveal geometric constellation and spotlight canvas
 * styled strictly with Growth Enzyme brand colors (#271C85, #4164E4, #5EB0E0, #CEFF00).
 */
export default function PortfolioHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Target cursor and smooth lerped cursor in CSS pixels relative to canvas
    let targetX = -999;
    let targetY = -999;
    let smoothX = -999;
    let smoothY = -999;
    let pointerActive = false;
    let nodes: NodePoint[] = [];

    function initNodes() {
      const count = Math.max(28, Math.min(72, Math.floor((width * height) / 14500)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: 1.5 + Math.random() * 1.8,
        isLime: idx % 4 === 0,
      }));
    }

    function resize() {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    }

    function onPointerMove(e: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= -60 && x <= rect.width + 60 && y >= -60 && y <= rect.height + 60) {
        targetX = x;
        targetY = y;
        if (!pointerActive) {
          smoothX = x;
          smoothY = y;
        }
        pointerActive = true;
      } else {
        pointerActive = false;
      }
    }

    function onPointerLeave() {
      pointerActive = false;
    }

    function draw() {
      if (!ctx || width === 0 || height === 0) {
        animId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (pointerActive) {
        smoothX += (targetX - smoothX) * 0.14;
        smoothY += (targetY - smoothY) * 0.14;
      }

      // 1. Soft interactive radial spotlight illuminating the background around cursor
      if (pointerActive) {
        const outerGlow = ctx.createRadialGradient(
          smoothX,
          smoothY,
          0,
          smoothX,
          smoothY,
          260
        );
        outerGlow.addColorStop(0, "rgba(206, 255, 0, 0.16)");
        outerGlow.addColorStop(0.38, "rgba(94, 176, 224, 0.16)");
        outerGlow.addColorStop(1, "rgba(65, 100, 228, 0)");
        ctx.fillStyle = outerGlow;
        ctx.fillRect(0, 0, width, height);

        // Crisp subtle blueprint grid revealed right inside the cursor halo
        const gridStep = 36;
        const radius = 210;
        const startX = Math.max(0, Math.floor((smoothX - radius) / gridStep) * gridStep);
        const endX = Math.min(width, Math.ceil((smoothX + radius) / gridStep) * gridStep);
        const startY = Math.max(0, Math.floor((smoothY - radius) / gridStep) * gridStep);
        const endY = Math.min(height, Math.ceil((smoothY + radius) / gridStep) * gridStep);

        ctx.save();
        ctx.beginPath();
        ctx.arc(smoothX, smoothY, radius, 0, Math.PI * 2);
        ctx.clip();

        ctx.strokeStyle = "rgba(217, 241, 251, 0.2)";
        ctx.lineWidth = 1;
        for (let x = startX; x <= endX; x += gridStep) {
          ctx.beginPath();
          ctx.moveTo(x, startY);
          ctx.lineTo(x, endY);
          ctx.stroke();
        }
        for (let y = startY; y <= endY; y += gridStep) {
          ctx.beginPath();
          ctx.moveTo(startX, y);
          ctx.lineTo(endX, y);
          ctx.stroke();
        }

        // Accent ring following pointer
        ctx.beginPath();
        ctx.arc(smoothX, smoothY, 72, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(206, 255, 0, 0.28)";
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      }

      // 2. Drift & render interactive constellation nodes + cursor links
      const linkDist = 135;
      const cursorRadius = 215;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!prefersReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }

        const dxCursor = smoothX - node.x;
        const dyCursor = smoothY - node.y;
        const distCursor = pointerActive
          ? Math.hypot(dxCursor, dyCursor)
          : Infinity;
        const boost =
          distCursor < cursorRadius ? 1 - distCursor / cursorRadius : 0;

        // Subtle node-to-node lines
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (0.1 + boost * 0.32);
            ctx.strokeStyle =
              boost > 0.25
                ? `rgba(206, 255, 0, ${alpha.toFixed(3)})`
                : `rgba(191, 230, 246, ${alpha.toFixed(3)})`;
            ctx.lineWidth = boost > 0.25 ? 1.2 : 0.85;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        // Direct interactive lines from cursor to nearby nodes
        if (pointerActive && distCursor < 185) {
          const lineAlpha = (1 - distCursor / 185) * 0.45;
          ctx.strokeStyle = `rgba(206, 255, 0, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(smoothX, smoothY);
          ctx.lineTo(node.x, node.y);
          ctx.stroke();
        }

        // Render dot
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + boost * 1.6, 0, Math.PI * 2);
        if (node.isLime || boost > 0.45) {
          ctx.fillStyle = `rgba(206, 255, 0, ${(0.38 + boost * 0.62).toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(217, 241, 251, ${(0.28 + boost * 0.55).toFixed(2)})`;
        }
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
