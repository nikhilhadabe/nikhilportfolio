"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    const onMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      
      gsap.to(cursor, {
        x,
        y,
        duration: 0.1,
        ease: "power2.out",
      });

      gsap.to(follower, {
        x,
        y,
        duration: 0.4,
        ease: "power3.out",
      });
    };

    const onMouseEnter = (e: any) => {
      if (
        e.target?.tagName === "BUTTON" ||
        e.target?.tagName === "A" ||
        e.target?.closest(".magnetic-target")
      ) {
        setIsHovering(true);
      }
    };

    const onMouseLeave = () => {
      setIsHovering(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseEnter);
    window.addEventListener("mouseout", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseEnter);
      window.removeEventListener("mouseout", onMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-cyan-400 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ transform: "translate(-50%, -50%)" }}
      />
      <div
        ref={followerRef}
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9998] border border-cyan-400/30 transition-all duration-300 ${
          isHovering ? "w-16 h-16 bg-cyan-400/10" : "w-10 h-10 bg-transparent"
        }`}
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <div className={`absolute inset-0 rounded-full blur-md bg-cyan-400/20 opacity-0 transition-opacity duration-300 ${isHovering ? "opacity-100" : ""}`} />
      </div>
    </>
  );
}
