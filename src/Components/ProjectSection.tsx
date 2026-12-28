
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, GithubLogo } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      id: 1,
      title: "Mindnest ",
      description: "Personal client website showcasing expertise in psychology",
      image: "/mindnest.png",
      tech: ["React", "Tailwind", "Shadcn"],
      demoUrl: "https://mindnest.co.in/",
      githubUrl: "#"
    },
    {
      id: 2,
      title: "Developer Portfolio",
      description: "Clean and modern portfolio showcasing development skills",
      image: "/developer_portfolio.png",
      tech: ["React", "Tailwind", "Three.Js"],
      demoUrl: "https://saptarsimitra.vercel.app/",
      githubUrl: "https://github.com/rishii64/3D_Portfolio"
    },
    {
      id: 3,
      title: "EHSPrints",
      description: "Online repository for different assets like posters, floor-markings, signages etc. enabling printing & customization service",
      image: "/ehsprints.png",
      tech: ["React.js", "Tailwind", "DaisyUI"],
      demoUrl: "https://ehsprints.com/",
      githubUrl: "#"
    },
    {
      id: 4,
      title: "Mackinlay",
      description: "Featuring a visually appealing design with a focus on modern aesthetics and user experience",
      image: "/mackinlay.png",
      tech: ["React.js", "CSS3", "MUI"],
      demoUrl: "https://mackinley-officialweb.vercel.app/",
      githubUrl: "https://github.com/rishii64/MACKINLEY_OFFICIALWEB"
    },
    {
      id: 5,
      title: "Interactive 3D Web",
      description: "3D interactive web experience with smooth transitions",
      image: "",
      tech: ["React", "Spline", "GSAP"],
      demoUrl: "#",
      githubUrl: "#"
    },
    {
      id: 6,
      title: "AuthKit Platform",
      description: "Modern authentication platform with glassmorphic design",
      image: "",
      tech: ["React", "Node.js", "Auth0"],
      demoUrl: "#",
      githubUrl: "#"
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current?.querySelectorAll('.project-card');
    let tl: gsap.core.Timeline | undefined;

    const ctx = gsap.context(() => {
      if (section && cards && cards.length > 0) {
        gsap.set(cards, {
          opacity: 0,
          y: 60,
          scale: 0.95
        });

        tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }).to(cards, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out"
        });
      }
    }, sectionRef);

    const handleNavigate = (e: Event) => {
      const detail = (e as CustomEvent<{ sectionId: string }>).detail;
      if (detail?.sectionId === 'projects') {
        tl?.play();
      }
    };
    window.addEventListener('section-navigate', handleNavigate);

    return () => {
      window.removeEventListener('section-navigate', handleNavigate);
      ctx.revert();
    };
  }, []);

  const handleCardHover = (card: Element, isHovering: boolean) => {
    gsap.to(card, {
      y: isHovering ? -10 : 0,
      scale: isHovering ? 1.02 : 1,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  return (
    <section id="projects" ref={sectionRef} className="py-20 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work, featuring cutting-edge web technologies and immersive user experiences.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card glass-strong rounded-2xl overflow-hidden hover:glow-primary transition-all duration-500 group"
              onMouseEnter={(e) => handleCardHover(e.currentTarget, true)}
              onMouseLeave={(e) => handleCardHover(e.currentTarget, false)}
            >
              <div className="relative overflow-hidden h-48 bg-gradient-to-br from-primary/20 via-background to-accent/20">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm font-medium">
                    {project.title}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs glass rounded-full text-accent">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a href={project.demoUrl} target='_blank'
                    className="flex items-center gap-2 px-4 py-2 glass rounded-lg hover:glow-accent transition-all duration-300 text-sm"
                  >
                    <ArrowUpRight size={16} />
                    Demo
                  </a>
                  <a href={project.githubUrl} target='_blank'
                    className="flex items-center gap-2 px-4 py-2 glass rounded-lg hover:glow-primary transition-all duration-300 text-sm"
                  >
                    <GithubLogo size={16} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;