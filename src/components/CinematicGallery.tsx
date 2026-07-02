"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

interface CinematicGalleryProps {
  images: { src: string; alt: string; span?: boolean }[];
}

export default function CinematicGallery({ images }: CinematicGalleryProps) {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!galleryRef.current) return;
    
    const items = galleryRef.current.querySelectorAll(".gallery-item");

    items.forEach((item, i) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div 
      ref={galleryRef}
      className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 w-full max-w-7xl mx-auto px-4 py-20"
    >
      {images.map((img, i) => (
        <div 
          key={i} 
          className={`gallery-item relative overflow-hidden rounded-xl bg-white/5 break-inside-avoid shadow-2xl ${img.span ? 'md:col-span-2' : ''}`}
        >
          {/* 
            Since we don't have actual high-res photos to bundle, we use Unsplash random placeholders 
            styled to look premium. Using 16:9 or 4:5 ratios based on random chance or 'span'.
          */}
          <div className="group block w-full relative h-[400px]">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Overlay to darken slightly, enhancing the cinematic mood */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
          </div>
        </div>
      ))}
    </div>
  );
}
