"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current!;
    const ring = ringRef.current!;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const move = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    };

    const animate = () => {
      // snappier follow
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animate);
    };

    const onDown = () => {
      ring.classList.add("cursor-click");
      dot.classList.add("cursor-click");
      window.setTimeout(() => {
        ring.classList.remove("cursor-click");
        dot.classList.remove("cursor-click");
      }, 180);
    };

    const isInteractive = (el: Element | null) =>
      !!el?.closest("a, button, [data-magnetic='true']");

    const onOver = (e: MouseEvent) => {
      if (isInteractive(e.target as Element)) {
        ring.classList.add("cursor-hover");
        dot.classList.add("cursor-hover");
      }
    };

    const onOut = (e: MouseEvent) => {
      if (isInteractive(e.target as Element)) {
        ring.classList.remove("cursor-hover");
        dot.classList.remove("cursor-hover");
      }
    };

    document.addEventListener("mousemove", move);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    animate();

    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
