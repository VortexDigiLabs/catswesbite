import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projects } from '../data';

export default function Works() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <section id="projects" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-bg-alt min-h-screen flex flex-col justify-center relative z-10">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 max-w-[1600px] mx-auto w-full">
        {/* Left: List */}
        <div className="w-full lg:w-1/2 flex flex-col gap-16 md:gap-24">
          {projects.map((project) => (
            <div 
              key={project.id}
              onMouseEnter={() => setActiveProject(project)}
              className="group cursor-pointer flex flex-col gap-4 md:gap-6"
            >
              <div className="flex items-baseline gap-4 md:gap-6">
                <span className="font-space text-text-muted text-sm md:text-base shrink-0">{project.id} / 04</span>
                <h2 className={`font-orbitron text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase transition-colors duration-300 break-words ${activeProject.id === project.id ? 'text-accent' : 'text-text-gold group-hover:text-accent'}`}>
                  {project.title}
                </h2>
              </div>
              
              {/* Mobile Media (visible only on small screens) */}
              <div className="block lg:hidden w-full aspect-[4/5] mt-4 overflow-hidden rounded-xl bg-bg-main">
                <video src={project.video} autoPlay loop muted playsInline className="w-full h-full object-cover" />
              </div>

              <div className="flex items-center gap-4 font-space text-text-muted text-xs md:text-sm tracking-widest uppercase">
                <span>{project.category}</span>
                <span>{project.type}</span>
              </div>
              <p className="font-space text-text-muted max-w-md text-sm md:text-base leading-relaxed">
                {project.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Right: Sticky Media (Desktop only) */}
        <div className="hidden lg:block w-full lg:w-1/2 relative">
          <div className="sticky top-32 w-full aspect-[4/5] max-h-[80vh] overflow-hidden rounded-2xl bg-bg-main shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.video
                key={activeProject.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                src={activeProject.video}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
