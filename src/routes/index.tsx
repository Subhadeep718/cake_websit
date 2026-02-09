"use client";
import { useRef } from "react";
import HeroBg from "@/components/HeroSection/HeroBg";
import HeroImg from "@/components/HeroSection/HeroImg";
import HeroText from "@/components/HeroSection/HeroText";
import Button from "@/components/UI/Button";
import { createFileRoute } from "@tanstack/react-router";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.to(".hero-float", {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        stagger: {
          amount: 0.3,
        },
      });
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden"
      style={{ perspective: "1000px" }}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-125 w-125 rounded-full bg-orange-500/20 blur-[120px] before:absolute before:inset-0 before:bg-orange-600/10 before:blur-[180px]" />

      <div className="relative z-10 flex flex-col items-center gap-8">
        <HeroText />

        <HeroImg Animation="hero-float" />
        <Button text="Shop Now" />
        <HeroBg Animation="hero-float" />
      </div>
    </section>
  );
}
