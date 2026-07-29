import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

interface HeroTextProps {
  subText?: string;
}

export default function HeroText({ subText = "Cupcake" }: HeroTextProps) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(SplitText);

      const split = new SplitText(".letter", {
        type: "chars",
        smartWrap: true,
      });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Background watermark word fades up
      tl.fromTo(
        ".bg-text",
        { opacity: 0, y: 14, filter: "blur(8px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.4 },
      );

      // Script letters stagger in with a crisp blur-lift
      tl.fromTo(
        split.chars,
        { opacity: 0, y: 18, scale: 0.8, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.7,
          stagger: { amount: 0.45, ease: "power2.out" },
          ease: "back.out(1.8)",
        },
        "-=0.9",
      );

      // Subtle ambient shimmer — barely-there scale breathe on the bg word
      gsap.to(".bg-text", {
        scale: 1.015,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.4,
      });
    },
    { scope: container },
  );

  return (
    <div ref={container} className="text-center">
      <div className="relative inline-block">
        <h1 className="bg-text text-8xl font-black tracking-tighter text-white/10 uppercase leading-none select-none">
          COOKIE
        </h1>

        <div className="absolute top-[68%] left-1/2 -translate-x-1/2 -translate-y-1/4 w-full flex justify-center">
          <span
            className="letter inline-block font-[Lie-to-me] text-5xl text-white normal-case drop-shadow-2xl"
            style={{ display: "inline-block" }}
          >
            {subText}
          </span>
        </div>
      </div>
    </div>
  );
}
