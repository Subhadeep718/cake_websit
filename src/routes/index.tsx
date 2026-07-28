"use client";
import { useGSAP } from "@gsap/react";
import { createFileRoute } from "@tanstack/react-router";
import { gsap } from "gsap";
import { useRef } from "react";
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
  return (
    <div
    // className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden"
    // style={{ perspective: "1000px" }}
    >
      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
      >
        <SwiperSlide>
          <FastHeroSection />
        </SwiperSlide>

        <SwiperSlide>
          <FastHeroSection />
        </SwiperSlide>

        <SwiperSlide>
          <FastHeroSection />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

function FastHeroSection() {
  const container = useRef<HTMLDivElement>(null);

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
    <div
      ref={container}
      className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden"
      // style={{ perspective: "1000px" }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-[76.9231%] -translate-y-1/2 
                h-80 w-80 rounded-full 
                bg-orange-500/40 blur-[100px]
                
                after:content-[''] after:absolute after:inset-0 
                after:bg-emerald-500/40 after:blur-[100px] 
                after:translate-x-1/2 after:translate-y-1/4
                
                before:content-[''] before:absolute before:inset-[-50%] 
                before:bg-orange-600/10 before:blur-[150px]"
      ></div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        <HeroText />

        <HeroImg Animation="hero-float" />
        <Button text="Shop Now" />
        <HeroBg />
      </div>
    </div>
  );
}
