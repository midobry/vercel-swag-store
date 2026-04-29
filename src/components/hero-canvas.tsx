"use client";

import { useEffect, useRef } from "react";

export default function HeroCanvas() {
const canvasRef = useRef<HTMLCanvasElement>(null);

useEffect(() => {
  const canvas = canvasRef.current;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let animationId: number;
  let mouse = { x: -999, y: -999 };

  const resize = () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  };

  resize();
  window.addEventListener("resize", resize);
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.addEventListener("mouseleave", () => {
    mouse.x = -999;
    mouse.y = -999;
  });

  const SPACING = 32;
  const DOT_RADIUS = 1.2;
  const MAX_DIST = 120;

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cols = Math.ceil(canvas.width / SPACING) + 1;
    const rows = Math.ceil(canvas.height / SPACING) + 1;

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = i * SPACING;
        const y = j * SPACING;

        const dx = mouse.x - x;
        const dy = mouse.y - y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const intensity = dist < MAX_DIST ? 1 - dist / MAX_DIST : 0;
        const alpha = 0.15 + intensity * 0.7;
        const radius = DOT_RADIUS + intensity * 2;

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      }
    }

    animationId = requestAnimationFrame(draw);
  };

  draw();

  return () => {
    cancelAnimationFrame(animationId);
    window.removeEventListener("resize", resize);
  };
}, []);

return (
  <canvas
    ref={canvasRef}
    className="absolute inset-0 h-full w-full"
    style={{ display: "block" }}
  />
);
}
