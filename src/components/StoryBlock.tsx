"use client";

import { motion } from "framer-motion";

interface StoryBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function StoryBlock({ children, delay = 0, className = "" }: StoryBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={`font-serif text-xl md:text-2xl leading-relaxed text-slate-200/90 ${className}`}
    >
      {children}
    </motion.div>
  );
}
