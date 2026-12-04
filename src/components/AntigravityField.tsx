"use client";

import { useEffect, useRef } from "react";

type ArtifactKind =
  | "files"
  | "forms"
  | "cards"
  | "docs"
  | "email"
  | "sales"
  | "qr"
  | "tasks";

interface FloatingArtifact {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  swayPhase: number;
  swaySpeed: number;
  alpha: number;
  kind: ArtifactKind;
  isAccent: boolean;
}

const ARTIFACT_KINDS: ArtifactKind[] = [
  "files",
  "forms",
  "cards",
  "docs",
  "email",
  "sales",
  "qr",
  "tasks",
];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawArtifactGlyph(
  ctx: CanvasRenderingContext2D,
  kind: ArtifactKind,
  s: number,
  strokeColor: string,
  accentColor: string
) {
  ctx.strokeStyle = strokeColor;
  ctx.fillStyle = accentColor;
  ctx.lineWidth = 1.25;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const u = s * 0.28; // inner icon half-span

  switch (kind) {
    case "files": {
      // Folder / Asset Vault artifact
      ctx.beginPath();
      ctx.moveTo(-u, -u * 0.65);
      ctx.lineTo(-u * 0.2, -u * 0.65);
      ctx.lineTo(0, -u * 0.35);
      ctx.lineTo(u, -u * 0.35);
      ctx.lineTo(u, u * 0.7);
      ctx.lineTo(-u, u * 0.7);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-u * 0.55, u * 0.15);
      ctx.lineTo(u * 0.55, u * 0.15);
      ctx.stroke();
      break;
    }

    case "forms": {
      // Form sheet with stacked input lines
      drawRoundedRect(ctx, -u * 0.85, -u * 0.95, u * 1.7, u * 1.9, 2.5);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-u * 0.45, -u * 0.42);
      ctx.lineTo(u * 0.45, -u * 0.42);
      ctx.moveTo(-u * 0.45, 0);
      ctx.lineTo(u * 0.45, 0);
      ctx.moveTo(-u * 0.45, u * 0.42);
      ctx.lineTo(u * 0.1, u * 0.42);
      ctx.stroke();
      break;
    }

    case "cards": {
      // Digital Business Card with avatar + contact lines
      drawRoundedRect(ctx, -u, -u * 0.68, u * 2, u * 1.36, 2.5);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(-u * 0.45, -u * 0.08, u * 0.22, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, -u * 0.22);
      ctx.lineTo(u * 0.62, -u * 0.22);
      ctx.moveTo(0, u * 0.14);
      ctx.lineTo(u * 0.48, u * 0.14);
      ctx.stroke();
      break;
    }

    case "docs": {
      // Documentation page with folded corner
      ctx.beginPath();
      ctx.moveTo(-u * 0.78, -u * 0.95);
      ctx.lineTo(u * 0.35, -u * 0.95);
      ctx.lineTo(u * 0.78, -u * 0.52);
      ctx.lineTo(u * 0.78, u * 0.95);
      ctx.lineTo(-u * 0.78, u * 0.95);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(u * 0.35, -u * 0.95);
      ctx.lineTo(u * 0.35, -u * 0.52);
      ctx.lineTo(u * 0.78, -u * 0.52);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-u * 0.4, -u * 0.1);
      ctx.lineTo(u * 0.4, -u * 0.1);
      ctx.moveTo(-u * 0.4, u * 0.32);
      ctx.lineTo(u * 0.25, u * 0.32);
      ctx.stroke();
      break;
    }

    case "email": {
      // Email Automation envelope + outgoing node
      drawRoundedRect(ctx, -u, -u * 0.65, u * 2, u * 1.3, 2.5);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-u, -u * 0.55);
      ctx.lineTo(0, u * 0.12);
      ctx.lineTo(u, -u * 0.55);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(u * 0.72, -u * 0.68, 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case "sales": {
      // Sales pipeline / invoice bars & trend
      ctx.beginPath();
      ctx.moveTo(-u * 0.85, u * 0.75);
      ctx.lineTo(u * 0.85, u * 0.75);
      ctx.stroke();

      drawRoundedRect(ctx, -u * 0.68, u * 0.05, u * 0.32, u * 0.7, 1);
      ctx.stroke();
      drawRoundedRect(ctx, -u * 0.16, -u * 0.35, u * 0.32, u * 1.1, 1);
      ctx.stroke();
      drawRoundedRect(ctx, u * 0.36, -u * 0.78, u * 0.32, u * 1.53, 1);
      ctx.stroke();
      break;
    }

    case "qr": {
      // Mini QR Code finder squares
      const q = u * 0.68;
      ctx.strokeRect(-u * 0.85, -u * 0.85, q, q);
      ctx.strokeRect(u * 0.85 - q, -u * 0.85, q, q);
      ctx.strokeRect(-u * 0.85, u * 0.85 - q, q, q);

      ctx.fillRect(u * 0.22, u * 0.22, u * 0.26, u * 0.26);
      ctx.fillRect(u * 0.58, u * 0.58, u * 0.26, u * 0.26);
      break;
    }

    case "tasks": {
      // Task Checklist node
      drawRoundedRect(ctx, -u * 0.85, -u * 0.85, u * 1.7, u * 1.7, 3);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-u * 0.42, u * 0.02);
      ctx.lineTo(-u * 0.1, u * 0.34);
      ctx.lineTo(u * 0.45, -u * 0.28);
      ctx.stroke();
      break;
    }
  }
}

export function AntigravityField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    let artifacts: FloatingArtifact[] = [];

    const initArtifacts = () => {
      const count = Math.min(28, Math.max(14, Math.floor((width * height) / 48000)));
      artifacts = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -(0.16 + Math.random() * 0.24),
        size: 28 + (idx % 3) * 5,
        angle: (Math.random() - 0.5) * 0.26,
        spin: (Math.random() - 0.5) * 0.0022,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.008,
        alpha: idx % 3 === 0 ? 0.52 : 0.34 + Math.random() * 0.14,
        kind: ARTIFACT_KINDS[idx % ARTIFACT_KINDS.length],
        isAccent: idx % 3 === 0,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initArtifacts();
    };

    const renderArtifact = (a: FloatingArtifact) => {
      ctx.save();
      ctx.translate(a.x, a.y);
      ctx.rotate(a.angle);
      ctx.globalAlpha = a.alpha;

      const half = a.size / 2;

      // Mini translucent artifact tile
      drawRoundedRect(ctx, -half, -half, a.size, a.size, 8);
      ctx.fillStyle = a.isAccent
        ? "rgba(239, 246, 255, 0.85)"
        : "rgba(248, 250, 252, 0.88)";
      ctx.fill();

      ctx.strokeStyle = a.isAccent
        ? "rgba(147, 197, 253, 0.85)"
        : "rgba(203, 213, 225, 0.85)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const strokeColor = a.isAccent ? "#1D4ED8" : "#64748B";
      const accentColor = a.isAccent ? "#2563EB" : "#94A3B8";
      drawArtifactGlyph(ctx, a.kind, a.size, strokeColor, accentColor);

      ctx.restore();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const a of artifacts) {
        renderArtifact(a);
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const a of artifacts) {
        if (mouse.active) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const radius = 150;
          if (distSq > 0 && distSq < radius * radius) {
            const dist = Math.sqrt(distSq);
            const force = ((radius - dist) / radius) * 0.55;
            a.x += (dx / dist) * force;
            a.y += (dy / dist) * force;
          }
        }

        a.swayPhase += a.swaySpeed;
        a.x += a.vx + Math.sin(a.swayPhase) * 0.14;
        a.y += a.vy;
        a.angle += a.spin;

        if (a.y < -a.size) {
          a.y = height + a.size;
          a.x = Math.random() * width;
        }
        if (a.x < -a.size) a.x = width + a.size;
        if (a.x > width + a.size) a.x = -a.size;

        renderArtifact(a);
      }

      animationId = window.requestAnimationFrame(tick);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (inside) {
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    if (prefersReducedMotion) {
      drawStatic();
    } else {
      animationId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
