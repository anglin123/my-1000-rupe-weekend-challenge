"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ScrollSectionProps {
  children: React.ReactNode;
  bgColor?: string; // Hex or css variable like 'var(--color-sunset-orange)'
  className?: string;
  id?: string;
}

export default function ScrollSection({
  children,
  bgColor = "var(--color-background)",
  className = "",
  id,
}: ScrollSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!sectionRef.current) return;

    // Changes the body background color when this section enters the viewport
    const tl = gsap.to("body", {
      backgroundColor: bgColor,
      duration: 1,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 50%", // When the top of the section hits the middle of the screen
        end: "bottom 50%",
        toggleActions: "play reverse play reverse",
      }
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [bgColor]);

  return (
    <section 
      id={id}
      ref={sectionRef} 
      className={`relative min-h-screen w-full flex flex-col py-24 ${className}`}
    >
      {children}
    </section>
  );
}
