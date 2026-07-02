"use client";

import dynamic from "next/dynamic";
import { ChevronDown } from "lucide-react";
import AudioPlayer from "@/components/AudioPlayer";
import ProgressBar from "@/components/ProgressBar";
import ScrollSection from "@/components/ScrollSection";
import StoryBlock from "@/components/StoryBlock";
import CinematicGallery from "@/components/CinematicGallery";

// Dynamically import the 3D scene to avoid SSR issues
const HeroScene = dynamic(() => import("@/components/HeroScene"), { ssr: false });

export default function Home() {
  const galleryImages = [
    { src: "https://images.unsplash.com/photo-1522881110034-7546059fc545?auto=format&fit=crop&q=80", alt: "Person looking at mountains" },
    { src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80", alt: "Boat on a quiet lake", span: true },
    { src: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80", alt: "Coffee shop alone" },
    { src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80", alt: "Tropical beach resort" },
    { src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80", alt: "Road trip perspective" },
  ];

  return (
    <main className="relative flex min-h-screen flex-col">
      <ProgressBar />
      <AudioPlayer />

      {/* HERO SECTION */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
        <HeroScene />
        
        <div className="z-10 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto mt-20">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 text-glow tracking-wide">
            What Traveling Alone <br className="hidden md:block"/> Taught Me About Life
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 font-light max-w-2xl">
            Some journeys change destinations. Some change you.
          </p>
          
          <div className="mt-20 animate-bounce text-slate-400">
            <ChevronDown size={32} />
          </div>
        </div>
      </section>

      {/* EMOTIONAL INTRODUCTION */}
      <ScrollSection bgColor="var(--color-ocean-blue)" className="items-center text-center md:text-left">
        <div className="max-w-3xl mx-auto px-6 space-y-12">
          <StoryBlock delay={0.2}>
            There was a time when the noise of the world became too loud. Not the physical noise—the cars, the crowds, the sirens—but the internal noise. The expectations. The pressure. The subtle, constant hum of asking myself if I was doing life correctly.
          </StoryBlock>
          
          <StoryBlock delay={0.4}>
            I was surrounded by people, yet I felt incredibly isolated. I realized that when you are constantly performing for others, you eventually forget who the performance is for. I needed space. I needed to disappear for a while, to find out who I was when no one was looking.
          </StoryBlock>

          <StoryBlock delay={0.6}>
            So, I packed a bag. Just one bag. I didn't tell many people. I just bought a one-way ticket, stepped onto a train heading into the deep night, and let the rhythm of the tracks replace my heartbeat.
          </StoryBlock>
        </div>
      </ScrollSection>

      {/* FIRST SOLO TRIP */}
      <ScrollSection bgColor="var(--color-moody-black)" className="items-center">
        <div className="max-w-3xl mx-auto px-6 space-y-12">
          <h2 className="text-4xl md:text-5xl font-serif text-sunset-orange mb-12">The First Step</h2>
          
          <StoryBlock>
            The first night was terrifying. I checked into a small, dimly lit hotel room in a city whose language I barely spoke. The door clicked shut, and the silence was deafening. There was no one to ask, "Where should we eat?" There was no one to distract me from my own thoughts.
          </StoryBlock>

          <StoryBlock>
            I walked down the cobblestone streets, my hands buried deep in my pockets. Every shadow seemed to amplify my loneliness. I found a tiny corner restaurant, sat at a table for two, and awkwardly occupied just one chair. I felt like everyone was watching the solo traveler.
          </StoryBlock>

          <StoryBlock>
            But they weren't. They were living their own lives. When the waiter brought me a bowl of warm, rustic soup and a glass of cheap wine, I took a sip. And in that ordinary moment, a strange realization washed over me: I was entirely, completely free.
          </StoryBlock>
        </div>
      </ScrollSection>

      {/* LESSONS LEARNED - CHAPTERS */}
      <ScrollSection bgColor="var(--color-sunset-orange)" className="items-center">
        <div className="max-w-4xl mx-auto px-6 space-y-24 text-moody-black">
          <div>
            <h3 className="text-3xl font-serif font-bold mb-6">Chapter 1: Silence Became My Best Friend</h3>
            <StoryBlock className="!text-moody-black/80">
              When you stop filling the void with small talk, you finally hear your own voice. The silence wasn't empty; it was full of answers I had been avoiding. I started listening to the wind, the rain against the window, and the soft rustle of leaves.
            </StoryBlock>
          </div>

          <div>
            <h3 className="text-3xl font-serif font-bold mb-6">Chapter 2: Nobody Is Watching</h3>
            <StoryBlock className="!text-moody-black/80">
              We carry a heavy, invisible audience with us. Traveling alone shattered that illusion. You can wear the wrong clothes, get lost, sit on a bench for three hours doing absolutely nothing—and the world keeps spinning. The liberation in insignificance is profound.
            </StoryBlock>
          </div>
          
          <div>
            <h3 className="text-3xl font-serif font-bold mb-6">Chapter 3: I Stopped Waiting</h3>
            <StoryBlock className="!text-moody-black/80">
              How much of life do we miss waiting for someone else to be ready? Waiting for the right time, the right companion, the right mood. When I traveled alone, the waiting stopped. If I wanted to see the sunrise from a mountain peak, I just went. I became the author of my own time.
            </StoryBlock>
          </div>
        </div>
      </ScrollSection>

      {/* GALLERY */}
      <ScrollSection bgColor="var(--color-background)" className="items-center">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-white mb-4">Quiet Moments</h2>
          <p className="text-slate-400">Memories captured in stillness.</p>
        </div>
        <CinematicGallery images={galleryImages} />
      </ScrollSection>

      {/* FINAL REFLECTION */}
      <ScrollSection bgColor="var(--color-moody-black)" className="items-center justify-center min-h-screen text-center">
        <div className="max-w-3xl mx-auto px-6 space-y-12">
          <StoryBlock>
            I came back with the same suitcase, but I wasn't the same person. The fragile, anxious version of myself who boarded that first train had dissolved somewhere between late-night bus rides and quiet morning coffees.
          </StoryBlock>

          <StoryBlock>
            I learned that loneliness is just a phase you pass through before you discover the luxury of solitude.
          </StoryBlock>

          <StoryBlock delay={1} className="mt-20">
            <span className="text-3xl md:text-5xl font-serif text-glowing-gold block leading-tight">
              "Sometimes the person you need most in life is the version of yourself you meet while traveling alone."
            </span>
          </StoryBlock>
        </div>
      </ScrollSection>
    </main>
  );
}
