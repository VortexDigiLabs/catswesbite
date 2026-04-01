import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center mix-blend-difference text-white pointer-events-none"
    >
      <div className="flex items-center gap-4 md:gap-8 pointer-events-auto">
        <a href="#" className="font-orbitron text-xl md:text-2xl lg:text-3xl font-bold tracking-wide hover:text-accent transition-colors whitespace-nowrap">VORTEX DIGI LABS</a>
        <span className="hidden lg:block font-space text-sm tracking-widest text-text-muted">SOUTH AFRICA</span>
      </div>
      
      <div className="flex items-center gap-4 md:gap-8 font-rajdhani text-lg md:text-xl font-bold tracking-wide pointer-events-auto">
        <a href="#projects" className="hover:text-accent transition-colors">WORKS</a>
        <a href="#about-me" className="hover:text-accent transition-colors">ABOUT</a>
        <a href="#footer" className="hover:text-accent transition-colors">CONTACT</a>
      </div>
    </motion.nav>
  );
}
