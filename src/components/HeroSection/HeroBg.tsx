import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import img2 from "@/assets/img/Alpro.png";
import img4 from "@/assets/img/Alprp1.png";
import img3 from "@/assets/img/Cadbury.png";
import img1 from "@/assets/img/Chocolate1.png";

const floatingImages = [
  {
    src: img4,
    position: "top-13 left-[5%]",
    size: "h-20",
    rotate: "rotate-[30deg]",
    blur: "blur-[1px]",
    z: "z-20",
    depth: 0.2,
  },
  {
    src: img1,
    position: "top-38 -left-34",
    size: "h-12",
    rotate: "rotate-[45deg]",
    blur: "",
    z: "z-30",
    depth: 0.35,
  },
  {
    src: img3,
    position: "top-[60%] -left-10",
    size: "h-20",
    rotate: "rotate-[45deg]",
    blur: "blur-[1px]",
    z: "z-20",
    depth: 0.4,
  },
  {
    src: img1,
    position: "top-20 -right-34",
    size: "h-12",
    rotate: "rotate-[45deg]",
    blur: "blur-[2px]",
    z: "z-20",
    depth: 0.3,
  },
  {
    src: img1,
    position: "top-56 -right-35",
    size: "h-30 w-30",
    rotate: "rotate-[12deg]",
    blur: "",
    z: "z-30",
    depth: 0.55,
  },
  {
    src: img2,
    position: "left-[45%] bottom-20",
    size: "h-18",
    rotate: "rotate-[15deg]",
    blur: "blur-[1px]",
    z: "z-20",
    depth: 0.25,
  },
  {
    src: img3,
    position: "left-[73%] bottom-55",
    size: "h-18",
    rotate: "rotate-[15deg]",
    blur: "blur-[2px]",
    z: "-z-10",
    depth: 0.2,
  },
];

export default function HeroBg() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".hero-item");

      // ── Entry: items fly in from random positions ──────────────────────
      const tl = gsap.timeline();

      tl.fromTo(
        items,
        {
          x: () => gsap.utils.random(-600, 600),
          y: () => gsap.utils.random(-400, 400),
          scale: 0,
          opacity: 0,
          rotation: () => gsap.utils.random(-270, 270),
          filter: "blur(16px)",
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          rotation: 0,
          filter: "blur(0px)",
          duration: 1.6,
          ease: "expo.out",
          stagger: {
            each: 0.07,
            from: "random",
          },
        },
      );

      // Subtle overshoot pop to signal "landed"
      tl.to(items, {
        scale: 1.06,
        duration: 0.12,
        ease: "power2.out",
        stagger: { each: 0.025, from: "random" },
      }).to(items, {
        scale: 1,
        duration: 0.4,
        ease: "elastic.out(1, 0.5)",
        stagger: { each: 0.025, from: "random" },
      });

      // ── Idle float: each item drifts independently ─────────────────────
      tl.add(() => {
        items.forEach((item) => {
          // Vertical drift
          gsap.to(item, {
            y: gsap.utils.random(-14, -6),
            x: gsap.utils.random(-6, 6),
            duration: gsap.utils.random(3.5, 5.5),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: gsap.utils.random(0, 1.5),
          });
          // Slow rotation sway
          gsap.to(item, {
            rotation: `+=${gsap.utils.random(6, 12)}`,
            duration: gsap.utils.random(5, 8),
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: gsap.utils.random(0, 2),
          });
        });
      });

      // ── Parallax on mouse move ─────────────────────────────────────────
      const onMouseMove = (e: MouseEvent) => {
        const mx = (e.clientX / window.innerWidth - 0.5) * 36;
        const my = (e.clientY / window.innerHeight - 0.5) * 36;

        items.forEach((item, i) => {
          gsap.to(item, {
            x: mx * floatingImages[i].depth,
            y: my * floatingImages[i].depth,
            duration: 1.2,
            ease: "power2.out",
            overwrite: "auto",
          });
        });
      };

      window.addEventListener("mousemove", onMouseMove);
      return () => window.removeEventListener("mousemove", onMouseMove);
    },
    { scope: container },
  );

  return (
    <div ref={container} className="absolute inset-0 pointer-events-none">
      {floatingImages.map((item) => (
        <div
          key={item.position}
          className={`hero-item absolute ${item.position} ${item.z}`}
        >
          <img
            src={item.src}
            alt=""
            draggable={false}
            className={`${item.size} ${item.rotate} ${item.blur} object-contain select-none`}
          />
        </div>
      ))}
    </div>
  );
}
