import { motion, type Variants } from "framer-motion";
import HeroImg1 from "@/assets/img/heroImg1.png";
interface HeroImgProps {
  animation: Variants;
}
export default function HeroImg({ animation }: HeroImgProps) {
  return (
    <motion.div
      variants={animation}
      initial="initial"
      animate="animate"
      className="relative flex-1 h-125 w-125 rotate-340 drop-shadow-[0_35px_35px_rgba(0,0,0,0.6)]"
    >
      <img
        src={HeroImg1}
        className="h-full w-full object-cover animate-float"
        alt="Cupcake"
      />

      {/* <div className="absolute -bottom-10 left-1/2 h-20 w-64 -translate-x-1/2 bg-white/10 blur-3xl rounded-full opacity-50" /> */}
    </motion.div>
  );
}
