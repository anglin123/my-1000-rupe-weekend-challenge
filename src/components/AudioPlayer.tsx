"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // We create the audio object on client side
    audioRef.current = new Audio("https://cdn.pixabay.com/download/audio/2022/10/25/audio_24a2fbf3ab.mp3?filename=rain-and-thunder-123739.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3; // Default low volume for ambient vibe

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 1 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <button
        onClick={togglePlay}
        className="glass-panel p-3 rounded-full text-slate-200 hover:text-white transition-all duration-300 hover:scale-110 shadow-[0_0_15px_rgba(255,255,255,0.1)] flex items-center justify-center group relative"
        aria-label={isPlaying ? "Mute ambient sound" : "Play ambient sound"}
      >
        {isPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
        
        {/* Glowing pulse effect when playing */}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full animate-ping bg-white/20 -z-10" />
        )}
      </button>
    </motion.div>
  );
}
