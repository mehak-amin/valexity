import React, { useEffect, useRef } from "react";

/**
 * HeroAmbientBubbles / FullPageAmbientBubbles
 * Extends the small glowing bubbles and micro-dot texture
 * from the 3D robot animation across the entire Hero section.
 */
export default function FullPageAmbientBubbles() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    let animId = null;
    let width = (canvas.width = container.clientWidth || window.innerWidth);
    let height = (canvas.height = container.clientHeight || 700);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = canvas.width = entry.contentRect.width;
        height = canvas.height = entry.contentRect.height;
      }
    });
    resizeObserver.observe(container);

    // 38 soft floating glowing bubbles matching ThreeHero3D particle texture
    const bubbleCount = 38;
    const bubbles = [];

    for (let i = 0; i < bubbleCount; i++) {
      bubbles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 3 + Math.random() * 7, // small delicate glowing bubbles
        baseAlpha: 0.2 + Math.random() * 0.35,
        speedY: 0.25 + Math.random() * 0.55, // gentle upward drift
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.012,
        swayAmplitude: 0.5 + Math.random() * 1.0,
      });
    }

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 1;

      for (let i = 0; i < bubbleCount; i++) {
        const b = bubbles[i];

        // Update position
        b.y -= b.speedY;
        b.x += Math.sin(time * b.swaySpeed + b.swayOffset) * b.swayAmplitude;

        // Loop vertically
        if (b.y < -30) {
          b.y = height + 30;
          b.x = Math.random() * width;
        }
        if (b.x < -30) b.x = width + 30;
        if (b.x > width + 30) b.x = -30;

        // Draw soft glowing bubble mote (matching Valexity #af52de / #d978fc)
        const grad = ctx.createRadialGradient(
          b.x,
          b.y,
          0,
          b.x,
          b.y,
          b.radius * 2.2
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${b.baseAlpha * 0.95})`);
        grad.addColorStop(0.35, `rgba(217, 120, 252, ${b.baseAlpha * 0.75})`);
        grad.addColorStop(0.7, `rgba(175, 82, 222, ${b.baseAlpha * 0.35})`);
        grad.addColorStop(1, "rgba(175, 82, 222, 0)");

        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(b.x, b.y, b.radius * 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Inner specular reflection dot
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${b.baseAlpha * 0.75})`;
        ctx.arc(
          b.x - b.radius * 0.3,
          b.y - b.radius * 0.3,
          b.radius * 0.35,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      resizeObserver.disconnect();
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Micro-dots texture grid matching the 3D conveyor track */}
      <div
        className="absolute inset-0 opacity-[0.28] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(175, 82, 222, 0.45) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 85%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 85%, transparent 100%)",
        }}
      />

      {/* 2. Floating soft glowing bubbles canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}
