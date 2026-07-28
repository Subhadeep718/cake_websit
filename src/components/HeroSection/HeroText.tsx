import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

interface HeroTextProps {
  mainText?: string;
  subText?: string;
}

export default function HeroText({
  // mainText,
  subText = "Cupcake",
}: HeroTextProps) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      const split = new SplitText(".letter", {
        type: "chars",
        smartWrap: true,
      });

      tl.fromTo(
        ".bg-text",
        {
          opacity: 0,
          y: -20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 3,
          ease: "power2.out",
        },
      );
      gsap.from(split.lines, {
        y: 100,
        opacity: 0,
        duration: 4,
        stagger: 0.1,
        ease: "power4.out",
      });
      tl.from(
        split.chars,
        {
          opacity: 0,
          y: 20,
          scale: 0.5,
          filter: "blur(10px)",
          duration: 0.8,
          stagger: 0.08,
          delay: 0.1,
          ease: "back.out(2)",
        },
        "-=0.6",
      );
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
            style={{
              display: "inline-block",
            }}
          >
            {subText}
          </span>
        </div>
      </div>
    </div>
  );
}
