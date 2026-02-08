import { motion, type Variants } from "framer-motion";

import img1 from "@/assets/img/Chocolate1.png";
import img2 from "@/assets/img/Alpro.png";
import img3 from "@/assets/img/Cadbury.png";
import img4 from "@/assets/img/Alprp1.png";

interface HeroBgProps {
  animation: Variants;
}

const floatingImages = [
  { src: img4, style: "top-13 left-[5%] h-20 rotate-30 blur-[1px]" },
  { src: img1, style: "top-38 -left-34 h-12 rotate-45" },
  { src: img3, style: "top-[60%] -left-10 h-20 rotate-45 blur-[1px]" },
  { src: img1, style: "top-20 -right-34 h-12 rotate-45 blur-[2px]" },
  { src: img1, style: "top-56 -right-35 h-30 w-30" },
  { src: img2, style: "left-[45%] bottom-20 h-18 rotate-15 blur-[1px]" },
  { src: img3, style: "left-[73%] bottom-55 h-18 rotate-15 blur-[1px] z-[-1]" },
];

export default function HeroBg({ animation }: HeroBgProps) {
  return (
    <>
      {floatingImages.map((item, index) => (
        <motion.div
          key={index}
          variants={animation}
          initial="initial"
          animate="animate"
          className={`absolute ${item.style}`}
        >
          <img
            src={item.src}
            className="w-full h-full object-contain"
            alt={`floating-img-${index}`}
          />
        </motion.div>
      ))}
    </>
  );
}
