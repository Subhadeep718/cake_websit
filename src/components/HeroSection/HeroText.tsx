import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

export default function HeroText() {
  const word = "COOKIE";

  const letterVariants = {
    hidden: { opacity: 0 },
    visible: (i: number) => ({
      opacity: 1,
      transition: { delay: i * 0.4 },
    }),
  };

  return (
    <div className="text-center">
      <h1 className="relative text-8xl font-black tracking-tighter text-white/10 uppercase">
        {word.split("").map((char, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={letterVariants}
            initial="hidden"
            animate="visible"
          >
            {char}
          </motion.span>
        ))}

        {/* Floating Cupcake Text */}
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="absolute mt-6 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/4 font-[Handsome] text-5xl text-white normal-case tracking-normal drop-shadow-lg"
        >
          Cupcake
        </motion.span>
      </h1>
    </div>
  );
}
