import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { skills } from '../data';

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState(skills[0]);

  return (
    <section className="py-24 md:py-40 px-6 md:px-12 lg:px-20 bg-bg-alt min-h-screen flex items-center relative z-10">
      <div className="max-w-[1600px] mx-auto w-full flex flex-col lg:flex-row gap-16 lg:gap-32 items-center">
        
        {/* Left: Media */}
        <div className="w-full lg:w-1/2 order-2 lg:order-1">
          <div className="w-full aspect-[4/5] md:aspect-square rounded-2xl md:rounded-[2rem] overflow-hidden bg-bg-main relative shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                {activeSkill.isVideo ? (
                  <video src={activeSkill.media} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                ) : (
                  <img src={activeSkill.media} alt={activeSkill.title} className="w-full h-full object-cover" />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right: List */}
        <div className="w-full lg:w-1/2 order-1 lg:order-2 flex flex-col gap-6 md:gap-8">
          <p className="font-space text-text-muted tracking-widest uppercase mb-4 text-sm">My Skills</p>
          <div className="flex flex-col gap-2 md:gap-4">
            {skills.map((skill) => (
              <div 
                key={skill.id}
                onMouseEnter={() => setActiveSkill(skill)}
                className="cursor-pointer group"
              >
                <h3 className={`font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase transition-colors duration-300 leading-[1.1] break-words ${activeSkill.id === skill.id ? 'text-accent' : 'text-text-gold group-hover:text-accent'}`}>
                  {skill.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
