import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about-me" className="py-24 md:py-40 px-6 md:px-12 lg:px-20 bg-bg-main relative z-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-20 mb-20 md:mb-32">
          <div className="flex-1">
            <p className="font-space text-accent tracking-widest uppercase mb-4 text-sm font-bold">Mandatory</p>
            <h2 className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-text-gold uppercase leading-[1.1]">
              About<br/>Me Section
            </h2>
          </div>
          <div className="flex-1 flex flex-col gap-8 md:gap-12 lg:pt-12">
            <p className="font-space text-accent-alt lg:text-right tracking-widest text-sm font-bold">2022 - NOW</p>
            <p className="font-space text-text-muted text-lg md:text-2xl leading-relaxed max-w-2xl">
              For 3 years, I’ve been working to bring what a brand does to life through digital experiences that are intuitive, human, and easy to connect with. I believe in design that stands out, the kind that’s built with intent, shaped by curiosity, and designed with passion.
            </p>
            <div className="flex gap-12 md:gap-24 mt-4 md:mt-8">
              <div>
                <div className="font-orbitron text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] font-black text-accent leading-none">03</div>
                <div className="font-space text-text-muted tracking-widest uppercase mt-2 text-sm">Years</div>
              </div>
              <div>
                <div className="font-orbitron text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] font-black text-accent-alt leading-none">50</div>
                <div className="font-space text-text-muted tracking-widest uppercase mt-2 text-sm">Projects</div>
              </div>
            </div>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="w-full aspect-video rounded-2xl md:rounded-[2rem] overflow-hidden bg-bg-alt border border-white/10"
        >
          <video 
            src="https://d2ep39xja52eog.cloudfront.net/showreel.mp4" 
            autoPlay loop muted playsInline 
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
