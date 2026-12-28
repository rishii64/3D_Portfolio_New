
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'phosphor-react';
import { scrollToSection } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
}));

const FooterSection = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const particles = particlesRef.current?.querySelectorAll('.particle');

    const ctx = gsap.context(() => {
      if (footer) {
        gsap.set(footer, {
          opacity: 0,
          y: 40
        });

        gsap.to(footer, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footer,
            start: "top 95%",
            toggleActions: "play none none none"
          }
        });
      }

      if (particles) {
        particles.forEach((particle, index) => {
          gsap.to(particle, {
            y: -30,
            x: (index % 2 === 0 ? 1 : -1) * 10,
            duration: 4 + (index % 3),
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
            delay: index * 0.2
          });
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative py-16 mt-20 overflow-hidden">
      {/* Floating Particles Background */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
        {FOOTER_PARTICLES.map((pos, i) => (
          <div
            key={i}
            className="particle absolute w-1 h-1 bg-primary rounded-full glow-primary opacity-30"
            style={pos}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">
            Saptarsi
          </div>
          
          <nav className="flex flex-wrap justify-center gap-8 mb-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="hover:text-accent transition-colors duration-300"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="hover:text-accent transition-colors duration-300"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="hover:text-accent transition-colors duration-300"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="hover:text-accent transition-colors duration-300"
            >
              Contact
            </button>
          </nav>
        </div>

        <div className="border-t border-border pt-8 text-center">
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            Made with <Heart size={16} className="text-red-500 animate-pulse" /> by Saptarsi
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            © 2023 All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
