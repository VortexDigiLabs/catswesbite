import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for the mouse movement
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Text moves opposite to mouse (background layer)
  const textX = useTransform(smoothX, [-0.5, 0.5], [30, -30]);
  const textY = useTransform(smoothY, [-0.5, 0.5], [30, -30]);

  // Video moves with mouse (foreground layer) to simulate following
  const videoX = useTransform(smoothX, [-0.5, 0.5], [-60, 60]);
  const videoY = useTransform(smoothY, [-0.5, 0.5], [-60, 60]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse position between -0.5 and 0.5
      const xPct = (e.clientX / window.innerWidth) - 0.5;
      const yPct = (e.clientY / window.innerHeight) - 0.5;
      mouseX.set(xPct);
      mouseY.set(yPct);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-bg-main">
      
      {/* TEXT LAYER (BEHIND) */}
      <motion.div 
        className="absolute inset-0 z-0 flex flex-col items-center justify-center text-center px-4 pointer-events-none"
        style={{ x: textX, y: textY }}
      >
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-orbitron text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] leading-[1] font-black uppercase tracking-tighter flex flex-col items-center w-full"
        >
          <span className="bg-gradient-to-b from-white via-gray-300 to-gray-500 text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]">Vortex</span>
          <span className="bg-gradient-to-b from-white via-gray-300 to-gray-500 text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(255,42,42,0.5)]">Digi Labs</span>
        </motion.h1>
      </motion.div>

      {/* VIDEO LAYER (FRONT) */}
      <motion.div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ x: videoX, y: videoY, scale: 1.15 }} // Scale up slightly to hide edges during parallax
      >
        <video
          src="https://d2ep39xja52eog.cloudfront.net/cat-peeps.webm"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-100 mix-blend-screen"
        />
        {/* Gradient at the bottom to blend seamlessly into the next section */}
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-bg-main to-transparent" />
      </motion.div>

    </section>
  );
}
