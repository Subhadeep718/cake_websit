import HeroBg from "@/components/HeroSection/HeroBg";
import HeroImg from "@/components/HeroSection/HeroImg";
import HeroText from "@/components/HeroSection/HeroText";
import Button from "@/components/UI/Button";
import { createFileRoute } from "@tanstack/react-router";
import type { Variants } from "framer-motion";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  const floatAnim: Variants = {
    initial: { y: 0 },
    animate: {
      y: [0, -10, 0],
      z: [0, 20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };
  return (
    <section className="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden ">
      <div
        className="
    absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
    h-125 w-125 rounded-full
    bg-orange-500/20 blur-[120px] 
    before:absolute before:inset-0 before:bg-orange-600/10 before:blur-[180px]
  "
      />

      <div className="relative z-10 flex flex-col items-center gap-8">
        <HeroText />

        <HeroImg animation={floatAnim} />
        <Button text="Shop Now" />
        <HeroBg animation={floatAnim} />
      </div>
    </section>
  );
}
