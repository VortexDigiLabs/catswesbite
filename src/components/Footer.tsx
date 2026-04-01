export default function Footer() {
  return (
    <footer id="footer" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-bg-alt border-t border-white/5 relative z-10">
      <div className="max-w-[1600px] mx-auto flex flex-col items-center text-center gap-12 md:gap-16">
        <h2 className="font-orbitron text-4xl sm:text-6xl md:text-7xl lg:text-[8rem] font-black text-text-gold uppercase leading-[1.1] tracking-tighter">
          Let's Make<br/>Things Click
        </h2>
        <p className="font-space text-accent-alt tracking-widest uppercase text-sm md:text-base max-w-2xl font-bold">
          Let's build something amazing together
        </p>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mt-4 md:mt-8">
          {[
            { name: 'Email', url: 'mailto:vortexdigilabs@gmail.com' },
            { name: 'Phone', url: 'tel:+27658024718' }
          ].map((link) => (
            <a 
              key={link.name} 
              href={link.url} 
              target="_blank"
              rel="noopener noreferrer"
              className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold text-text-muted hover:text-accent transition-colors uppercase relative group break-words"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-text-muted group-hover:bg-accent transition-colors origin-left scale-x-100 group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <div className="w-full h-px bg-white/10 my-8 md:my-16" />

        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 font-space text-text-muted text-xs md:text-sm tracking-widest uppercase">
          <p>Made with love using React & Tailwind</p>
          <p>© 2026 Vortex Digi Labs. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
