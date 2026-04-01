import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const active = testimonials[currentIndex];

  return (
    <section className="py-24 md:py-40 px-6 md:px-12 lg:px-20 bg-bg-main relative z-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-16 md:mb-24">
          <p className="font-space text-accent tracking-widest uppercase mb-4 text-sm font-bold">That's What</p>
          <h2 className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-text-gold uppercase leading-[1.1]">
            They Said
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          {/* Left: Controls & List */}
          <div className="w-full lg:w-1/3 flex flex-col justify-between gap-12">
            <div className="flex flex-col gap-6 md:gap-8 border-l border-white/10 pl-6 md:pl-8">
              {testimonials.map((t, idx) => (
                <button 
                  key={t.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`text-left font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold uppercase transition-colors duration-300 break-words ${currentIndex === idx ? 'text-accent' : 'text-text-muted hover:text-text-gold'}`}
                >
                  {t.company}
                </button>
              ))}
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={prev} 
                className="p-4 rounded-full border border-accent text-accent hover:bg-accent hover:text-bg-main transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} strokeWidth={2} />
              </button>
              <button 
                onClick={next} 
                className="p-4 rounded-full border border-accent text-accent hover:bg-accent hover:text-bg-main transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-2/3 relative min-h-[400px] md:min-h-[350px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col justify-between"
              >
                <p className="font-space text-xl md:text-3xl text-text-muted leading-relaxed">
                  "{active.text}"
                </p>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-12">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden shrink-0 border-2 border-accent">
                    <img src={active.image} alt={active.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 className="font-orbitron text-xl sm:text-2xl md:text-3xl font-bold text-text-gold uppercase tracking-wide">{active.name}</h4>
                    <p className="font-space text-accent-alt text-xs md:text-sm tracking-widest uppercase font-medium">{active.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
