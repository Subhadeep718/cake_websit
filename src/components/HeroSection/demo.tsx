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
      const wrappers = gsap.utils.toArray<HTMLElement>(".hero-item");
      const imgs = gsap.utils.toArray<HTMLElement>(".hero-img");

      gsap.fromTo(
        wrappers,
        {
          x: () => gsap.utils.random(-700, 700),
          y: () => gsap.utils.random(-500, 500),
          scale: 0,
          opacity: 0,
          rotation: () => gsap.utils.random(-360, 360),
          filter: "blur(20px)",
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          rotation: 0,
          filter: "blur(0px)",
          duration: 1.3,
          ease: "expo.out",
          stagger: {
            each: 0.08,
            from: "random",
          },
        },
      );

      imgs.forEach((img) => {
        animate(img);
      });

      function animate(img: HTMLElement) {
        const loop = () => {
          gsap
            .timeline({
              onComplete: () => {
                gsap.delayedCall(gsap.utils.random(0.8, 2), loop);
              },
            })

            // Float
            .to(img, {
              x: gsap.utils.random(-8, 8),
              y: gsap.utils.random(-18, -8),
              rotation: gsap.utils.random(-6, 6),
              duration: gsap.utils.random(1.5, 2.5),
              ease: "sine.inOut",
              yoyo: true,
              repeat: 1,
            })

            // Shoot away
            .to(img, {
              x: gsap.utils.random(-250, 250),
              y: gsap.utils.random(-180, 180),
              rotation: gsap.utils.random(-180, 180),
              scale: gsap.utils.random(0.7, 1.2),
              opacity: 0.75,
              duration: 0.35,
              ease: "power2.in",
            })

            // Return
            .to(img, {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: "elastic.out(1,0.45)",
            });
        };

        loop();
      }

      // const move = (e: MouseEvent) => {
      //   const mx = (e.clientX / window.innerWidth - 0.5) * 40;
      //   const my = (e.clientY / window.innerHeight - 0.5) * 40;

      //   wrappers.forEach((item, i) => {
      //     gsap.to(item, {
      //       x: mx * floatingImages[i].depth,
      //       y: my * floatingImages[i].depth,
      //       duration: 0.8,
      //       ease: "power3.out",
      //     });
      //   });
      // };
    },
    { scope: container },
  );

  return (
    <div ref={container} className="absolute inset-0 pointer-events-none ">
      {floatingImages.map((item) => (
        <div
          key={item.position}
          className={`hero-item absolute ${item.position} ${item.z}`}
        >
          <img
            src={item.src}
            alt=""
            draggable={false}
            className={`hero-img ${item.size} ${item.rotate} ${item.blur} object-contain select-none`}
          />
        </div>
      ))}
    </div>
  );
}
