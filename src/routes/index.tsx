"use client";
import { useGSAP } from "@gsap/react";
import { createFileRoute } from "@tanstack/react-router";
import { gsap } from "gsap";
import { useRef, useState } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import HeroBg from "@/components/HeroSection/HeroBg";
import HeroImg from "@/components/HeroSection/HeroImg";
import HeroText from "@/components/HeroSection/HeroText";
import Button from "@/components/UI/Button";
import "swiper/css";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  // animationKey increments on every slide change, forcing FastHeroSection to remount
  // and replay all GSAP animations from the beginning
  const [animationKey, setAnimationKey] = useState(0);

  const handleSlideChange = () => {
    setAnimationKey((prev) => prev + 1);
  };

  return (
    <div>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        speed={900}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
        }}
        onSlideChange={handleSlideChange}
      >
        <SwiperSlide>
          <FastHeroSection key={`slide-0-${animationKey}`} />
        </SwiperSlide>

        <SwiperSlide>
          <FastHeroSection key={`slide-1-${animationKey}`} />
        </SwiperSlide>

        <SwiperSlide>
          <FastHeroSection key={`slide-2-${animationKey}`} />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

function FastHeroSection() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();

      // Glow orb fades in softly before content arrives
      tl.fromTo(
        ".hero-orb",
        { opacity: 0, scale: 0.6 },
        { opacity: 1, scale: 1, duration: 1.6, ease: "power2.out" },
      );

      // Content group lifts in as a unit
      tl.fromTo(
        ".hero-content",
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 1.0, ease: "power3.out" },
        "-=1.1",
      );

      // Continuous float on the hero image — gentle, slow, premium
      gsap.to(".hero-float", {
        y: -12,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: container },
  );

  return (
    <div
      ref={container}
      className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="hero-orb absolute top-1/2 left-1/2 -translate-x-[76.9231%] -translate-y-1/2
                h-80 w-80 rounded-full
                bg-orange-500/40 blur-[100px]
                after:content-[''] after:absolute after:inset-0
                after:bg-emerald-500/40 after:blur-[100px]
                after:translate-x-1/2 after:translate-y-1/4
                before:content-[''] before:absolute before:inset-[-50%]
                before:bg-orange-600/10 before:blur-[150px]"
      />

      <div className="hero-content relative z-10 flex flex-col items-center gap-8">
        <HeroText />
        <HeroImg Animation="hero-float" />
        <Button text="Shop Now" />
        <HeroBg />
      </div>
    </div>
  );
}
