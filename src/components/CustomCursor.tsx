"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<SVGSVGElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;

      if (cursor) {
        cursor.style.left = `${currentX}px`;
        cursor.style.top = `${currentY}px`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <svg
      ref={cursorRef}
      className="crosshair-cursor hidden md:block"
      width="40"
      height="40"
      viewBox="0 0 40 40"
      style={{ transform: "translate(-50%, -50%)" }}
    >
      {/* Horizontal line */}
      <line x1="0" y1="20" x2="15" y2="20" stroke="#FF3E00" strokeWidth="1" />
      <line x1="25" y1="20" x2="40" y2="20" stroke="#FF3E00" strokeWidth="1" />
      {/* Vertical line */}
      <line x1="20" y1="0" x2="20" y2="15" stroke="#FF3E00" strokeWidth="1" />
      <line x1="20" y1="25" x2="20" y2="40" stroke="#FF3E00" strokeWidth="1" />
      {/* Center dot */}
      <circle
        ref={dotRef}
        cx="20"
        cy="20"
        r="2"
        fill="#FF3E00"
        opacity="0.8"
      />
      {/* Corner brackets */}
      <path d="M 8 8 L 8 12" stroke="#FF3E00" strokeWidth="0.5" fill="none" />
      <path d="M 8 8 L 12 8" stroke="#FF3E00" strokeWidth="0.5" fill="none" />
      <path d="M 32 8 L 32 12" stroke="#FF3E00" strokeWidth="0.5" fill="none" />
      <path d="M 32 8 L 28 8" stroke="#FF3E00" strokeWidth="0.5" fill="none" />
      <path d="M 8 32 L 8 28" stroke="#FF3E00" strokeWidth="0.5" fill="none" />
      <path d="M 8 32 L 12 32" stroke="#FF3E00" strokeWidth="0.5" fill="none" />
      <path d="M 32 32 L 32 28" stroke="#FF3E00" strokeWidth="0.5" fill="none" />
      <path d="M 32 32 L 28 32" stroke="#FF3E00" strokeWidth="0.5" fill="none" />
    </svg>
  );
}
