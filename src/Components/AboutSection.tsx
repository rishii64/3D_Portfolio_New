
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileHtml, FileCss, FileJs, Atom, Palette, Code, Leaf, GithubLogo, GitMerge } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  const skills = [
    { name: 'HTML5', icon: FileHtml, color: 'text-orange-500' },
    { name: 'CSS3', icon: FileCss, color: 'text-blue-500' },
    { name: 'JavaScript', icon: FileJs, color: 'text-yellow-500' },
    { name: 'React', icon: Atom, color: 'text-cyan-500' },
    { name: 'Node.js', icon: Code, color: 'text-green-600' },
    { name: 'MongoDB', icon: Leaf, color: 'text-green-600' },
    { name: 'GSAP', icon: Palette, color: 'text-green-500' },
    { name: 'Github', icon: GithubLogo, color: 'text-white-600' },
    { name: 'Git', icon: GitMerge, color: 'text-orange-500' },
  ];

  useEffect(() => {
    const tweens: gsap.core.Tween[] = [];
    const ctx = gsap.context(() => {
      // Image animation
      tweens.push(
        gsap.fromTo(imageRef.current,
          { x: -80, opacity: 0, rotation: -5 },
          {
            x: 0,
            opacity: 1,
            rotation: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              toggleActions: 'play none none none'
            }
          }
        )
      );

      // Content animation
      tweens.push(
        gsap.fromTo(contentRef.current?.children || [],
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              toggleActions: 'play none none none'
            }
          }
        )
      );

      // Skills animation
      tweens.push(
        gsap.fromTo(skillsRef.current?.children || [],
          { y: 30, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              toggleActions: 'play none none none'
            }
          }
        )
      );
    }, sectionRef);

    const handleNavigate = (e: Event) => {
      const detail = (e as CustomEvent<{ sectionId: string }>).detail;
      if (detail?.sectionId === 'about') {
        tweens.forEach((t) => t.play());
      }
    };
    window.addEventListener('section-navigate', handleNavigate);

    return () => {
      window.removeEventListener('section-navigate', handleNavigate);
      ctx.revert();
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div ref={imageRef} className="relative">
            <div className="relative w-80 h-80 mx-auto lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 p-1 animate-pulse">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
                  <img
                    src="https://res.cloudinary.com/rishiicloudinary/image/upload/v1751309827/Avatar_nlwfbb.jpg"
                    alt="Saptarsi"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>

              {/* Floating elements around image */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-purple-400 rounded-full animate-float opacity-60"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-500 rounded-full animate-float opacity-60" style={{ animationDelay: '1s' }}></div>
              <div className="absolute top-1/2 -left-8 w-4 h-4 bg-cyan-400 rounded-full animate-float opacity-60" style={{ animationDelay: '2s' }}></div>
            </div>
          </div>
          {/* Content */}
          <div ref={contentRef} className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                About <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
              </h2>
              <p className="text-lg text-white/70 leading-relaxed mb-6">
                I'm a passionate web developer with over 1.5 years of experience creating
                stunning digital experiences. I specialize in modern web technologies
                and love bringing creative ideas to life through code.
              </p>
              <p className="text-lg text-white/70 leading-relaxed">
                My expertise spans from front-end development to creating immersive
                user interfaces with advanced animations and 3D elements. I'm always
                exploring new technologies to push the boundaries of web development.
              </p>
            </div>

            {/* Skills Grid */}
            <div ref={skillsRef} className="grid grid-cols-3 gap-4">
              {skills.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="skill-icon glass p-4 rounded-lg text-center hover:glow-accent transition-all duration-300 group cursor-pointer"
                  >
                    <IconComponent size={32} className={`mx-auto mb-2 ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
                    <span className="text-sm font-medium">{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;