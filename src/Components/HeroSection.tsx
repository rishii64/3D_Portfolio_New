
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'phosphor-react';
import { scrollToSection } from '@/lib/utils';

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const splineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Use GPU-composited opacity & transform only (avoid filter: blur on large/iframe layers)
      gsap.set([headlineRef.current, subtitleRef.current, ctaRef.current], {
        opacity: 0,
        y: 40,
      });
      gsap.set(splineRef.current, {
        opacity: 0,
      });

      tl.to(headlineRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
      })
      .to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out"
      }, "-=0.4")
      .to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out"
      }, "-=0.3")
      .to(splineRef.current, {
        opacity: 0.6,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.6");

      // Floating orbs animation
      const orbs = heroRef.current?.querySelectorAll('.glow-orb');
      orbs?.forEach((orb, index) => {
        gsap.to(orb, {
          y: -20,
          duration: 3 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
          delay: index * 0.3
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleCTAHover = (isHovering: boolean) => {
    gsap.to(ctaRef.current, {
      scale: isHovering ? 1.05 : 1,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  return (
    <section id="home" ref={heroRef} className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Spline 3D */}
      <div ref={splineRef} className="absolute inset-0 overflow-hidden opacity-60 pointer-events-none will-change-transform">
        <iframe
          src='https://my.spline.design/worldplanet-IJ278VqLNN1DkHIfjNZbQVi0/'
          frameBorder='0'
          title="3D Planet Background"
          className="w-full h-[calc(100%+65px)] pointer-events-none"
        />
      </div>

      {/* Floating Orbs */}
      <div className="glow-orb absolute top-20 left-10 w-4 h-4 bg-primary rounded-full glow-primary opacity-60"></div>
      <div className="glow-orb absolute top-40 right-20 w-6 h-6 bg-accent rounded-full glow-accent opacity-40"></div>
      <div className="glow-orb absolute bottom-32 left-20 w-3 h-3 bg-primary rounded-full glow-primary opacity-50"></div>
      <div className="glow-orb absolute bottom-20 right-10 w-5 h-5 bg-accent rounded-full glow-accent opacity-30"></div>

      {/* Content */}
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 
          ref={headlineRef}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent glow-text">
            Saptarsi
          </span>
          <br />
          <span className="text-3xl md:text-5xl lg:text-6xl text-muted-foreground font-light">
            Software Developer
          </span>
        </h1>

        <p 
          ref={subtitleRef}
          className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
        >
          Crafting digital experiences that inspire and engage through innovative design and cutting-edge technology.
        </p>

        <button
          ref={ctaRef}
          className="glass-strong px-8 py-4 rounded-full text-lg font-semibold bg-gradient-to-r from-primary to-accent text-white hover:glow-primary transition-all duration-300 inline-flex items-center gap-3"
          onMouseEnter={() => handleCTAHover(true)}
          onMouseLeave={() => handleCTAHover(false)}
          onClick={() => scrollToSection('contact')}
        >
          Hire Me
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;