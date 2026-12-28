
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

gsap.registerPlugin(ScrollTrigger);

const CAREER_PARTICLES = Array.from({ length: 15 }, (_, i) => ({
  left: `${(i * 41 + 17) % 100}%`,
  top: `${(i * 59 + 11) % 100}%`,
}));

const CareerSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const techStackRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  const experiences = [
    {
      id: 1,
      title: "Senior Full Stack Developer",
      company: "TechCorp",
      duration: "Jan 2023 – Present",
      logo: "🚀",
      technologies: ["React", "Node.js", "MongoDB", "AWS", "TypeScript"],
      highlights: [
        "Led development of scalable microservices architecture",
        "Improved application performance by 40% through optimization",
        "Mentored junior developers and established code review processes"
      ]
    },
    {
      id: 2,
      title: "Full Stack Developer",
      company: "Mackinlay",
      duration: "Jun 2021 – Dec 2022",
      logo: "💼",
      technologies: ["Vue.js", "Express", "PostgreSQL", "Docker"],
      highlights: [
        "Built responsive web applications with modern frameworks",
        "Integrated third-party APIs and payment gateways",
        "Collaborated with cross-functional teams in agile environment"
      ]
    },
    {
      id: 3,
      title: "Frontend Developer",
      company: "StartupXYZ",
      duration: "Mar 2020 – May 2021",
      logo: "⚡",
      technologies: ["React", "Redux", "Sass", "Jest"],
      highlights: [
        "Developed pixel-perfect UI components from Figma designs",
        "Optimized bundle size reducing load times by 60%",
        "Implemented comprehensive testing suite with 90% coverage"
      ]
    }
  ];

  const techStack = [
    "React", "Node.js", "MongoDB", "AWS", "TypeScript", "Docker", 
    "GraphQL", "PostgreSQL", "Git", "Jira", "Figma", "Jest"
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const timeline = timelineRef.current;
    const techStackEl = techStackRef.current;
    const particles = particlesRef.current?.querySelectorAll('.particle');
    const revealAnimations: gsap.core.Animation[] = [];

    const ctx = gsap.context(() => {
      if (section && title && subtitle && timeline && techStackEl) {
        gsap.set([title, subtitle], {
          opacity: 0,
          y: 30
        });

        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        });

        headerTl
          .to(title, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out"
          })
          .to(subtitle, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out"
          }, "-=0.4");

        revealAnimations.push(headerTl);

        const cards = timeline.querySelectorAll('.timeline-card');
        cards.forEach((card) => {
          gsap.set(card, {
            opacity: 0,
            y: 40
          });

          const cardTween = gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none none"
            }
          });
          revealAnimations.push(cardTween);

          ScrollTrigger.create({
            trigger: card,
            start: "top 70%",
            end: "bottom 30%",
            onEnter: () => gsap.to(card, {
              boxShadow: "0 0 30px hsl(var(--primary) / 0.4)",
              duration: 0.4
            }),
            onLeave: () => gsap.to(card, {
              boxShadow: "0 0 20px hsl(var(--primary) / 0.2)",
              duration: 0.4
            }),
            onEnterBack: () => gsap.to(card, {
              boxShadow: "0 0 30px hsl(var(--primary) / 0.4)",
              duration: 0.4
            }),
            onLeaveBack: () => gsap.to(card, {
              boxShadow: "0 0 20px hsl(var(--primary) / 0.2)",
              duration: 0.4
            })
          });
        });

        const techItems = techStackEl.querySelectorAll('.tech-item');
        gsap.set(techItems, {
          opacity: 0,
          scale: 0.9
        });

        const techTween = gsap.to(techItems, {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.06,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: techStackEl,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        });
        revealAnimations.push(techTween);
      }

      if (particles) {
        particles.forEach((particle, index) => {
          gsap.to(particle, {
            y: -40,
            x: (index % 2 === 0 ? 1 : -1) * 15,
            rotation: (index % 4) * 90,
            duration: 6 + (index % 4),
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
            delay: index * 0.3
          });
        });
      }
    }, sectionRef);

    const handleNavigate = (e: Event) => {
      const detail = (e as CustomEvent<{ sectionId: string }>).detail;
      if (detail?.sectionId === 'career') {
        revealAnimations.forEach((anim) => anim.play());
      }
    };
    window.addEventListener('section-navigate', handleNavigate);

    return () => {
      window.removeEventListener('section-navigate', handleNavigate);
      ctx.revert();
    };
  }, []);

  return (
    <section 
      id="career" 
      ref={sectionRef} 
      className="py-20 relative overflow-hidden"
    >
      {/* Floating Particles Background */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
        {CAREER_PARTICLES.map((pos, i) => (
          <div
            key={i}
            className="particle absolute w-2 h-2 bg-accent rounded-full glow-accent opacity-20"
            style={pos}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            ref={titleRef}
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
          >
            Career
          </h2>
          <p 
            ref={subtitleRef}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            My Journey Through Code & Creativity
          </p>
        </div>

        {/* Desktop Timeline */}
        <div ref={timelineRef} className="hidden md:block relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-accent to-primary opacity-30"></div>
          
          {experiences.map((exp, index) => (
            <div key={exp.id} className={`timeline-card relative mb-16 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'}`}>
              {/* Timeline Marker */}
              <div className={`absolute top-8 w-4 h-4 bg-primary rounded-full glow-primary ${index % 2 === 0 ? 'right-0 transform translate-x-1/2' : 'left-0 transform -translate-x-1/2'}`}>
                <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-30"></div>
              </div>
              
              <Card className={`glass-strong border-2 border-primary/20 hover:border-primary/40 transition-all duration-300 ${index % 2 === 0 ? 'mr-8' : 'ml-8'}`}>
                <CardHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="text-3xl">{exp.logo}</div>
                    <div>
                      <CardTitle className="text-xl text-foreground">{exp.title}</CardTitle>
                      <CardDescription className="text-primary font-semibold">{exp.company}</CardDescription>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{exp.duration}</p>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-accent mb-2">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="glass text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-accent mb-2">Key Highlights</h4>
                    <ul className="space-y-1">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Mobile Accordion */}
        <div className="block md:hidden">
          <Accordion type="single" collapsible className="space-y-4">
            {experiences.map((exp) => (
              <AccordionItem key={exp.id} value={`item-${exp.id}`} className="glass-strong border-2 border-primary/20 rounded-lg">
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <div className="flex items-center gap-4 text-left">
                    <div className="text-2xl">{exp.logo}</div>
                    <div>
                      <div className="font-semibold text-foreground">{exp.title}</div>
                      <div className="text-sm text-primary">{exp.company}</div>
                      <div className="text-xs text-muted-foreground">{exp.duration}</div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-accent mb-2">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="glass text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-accent mb-2">Key Highlights</h4>
                      <ul className="space-y-1">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Tech Stack Highlights */}
        <div ref={techStackRef} className="mt-20">
          <h3 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Tech Stack Mastery
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech) => (
              <div
                key={tech}
                className="tech-item glass-strong px-4 py-2 rounded-full border border-primary/20 hover:border-accent/40 transition-all duration-300 hover:glow-accent"
              >
                <span className="text-sm font-medium text-foreground">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerSection;

// import React, { useEffect, useRef } from 'react';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { Atom, Code, } from "phosphor-react";
// import gsap from 'gsap';

// gsap.registerPlugin(ScrollTrigger);
// import '../career.css';

// export default function CareerSection() {
//     const timelineRef = useRef<HTMLDivElement>(null);
//     const jobDetailRef = useRef<HTMLDivElement>(null);

//     useEffect(() => {
//         if (timelineRef.current && jobDetailRef.current) {
//             gsap.from(timelineRef.current.querySelectorAll(".timeline-item"), {
//                 scrollTrigger: {
//                     trigger: timelineRef.current,
//                     start: "top 80%",
//                 },
//                 opacity: 0,
//                 x: -60,
//                 stagger: 0.2,
//                 duration: 1,
//                 ease: "power2.out",
//             });

//             gsap.from(jobDetailRef.current, {
//                 scrollTrigger: {
//                     trigger: jobDetailRef.current,
//                     start: "top 90%",
//                 },
//                 y: 60,
//                 opacity: 0,
//                 duration: 1,
//                 ease: "power3.out",
//             });
//         }
//     }, []);

//     return (
//         <section id="career" className="career-section">
//             <div className="timeline" ref={timelineRef}>
//                 <div className="timeline-item active">
//                     <span className="dot"></span>
//                     <p>2023–2024</p>
//                 </div>
//                 <div className="timeline-item">
//                     <span className="dot"></span>
//                     <p>2022–2023</p>
//                 </div>
//                 <div className="timeline-item">
//                     <span className="dot"></span>
//                     <p>2021–2022</p>
//                 </div>
//             </div>

//             <div className="job-detail" ref={jobDetailRef}>
//                 <h3 className="role-title">Full Stack Developer</h3>
//                 <p className="company-name">Mackinlay</p>
//                 <p className="job-description">
//                     Built full-stack applications using the MERN stack, integrated AWS services for asset handling,
//                     and deployed secure admin dashboards with role-based authentication.
//                 </p>
//                 <div className="tech-stack">
//                     <Atom size={40} color="#00eaff" weight="duotone" />
//                     <Code size={40} color="#00eaff" weight="duotone" />
//                     {/* <AmazonLogo size={40} color="#00eaff" weight="duotone" /> */}
//                 </div>
//             </div>

//             <div className="career-cta">
//                 <h4>Want this experience behind your next project?</h4>
//                 <a href="#contact" className="glow-button">Let’s Work Together</a>
//             </div>
//         </section>
//     )
// }
