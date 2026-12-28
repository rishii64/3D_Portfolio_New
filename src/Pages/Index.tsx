
import { useState, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Components
import Preloader from '../Components/Preloader';
import Navigation from '../Components/Navigation';
import HeroSection from '../Components/HeroSection';
import AboutSection from '../Components/AboutSection';
import ProjectsSection from '../Components/ProjectSection';
import CareerSection from '@/Components/CareerSection';
import ContactSection from '../Components/ContactSection';
import FooterSection from '../Components/FooterSection';

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (isLoading) return;

        ScrollTrigger.config({ ignoreMobileResize: true });

        // Refresh ScrollTrigger after sections and images settle
        const rafId = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });
        const timerId = window.setTimeout(() => {
            ScrollTrigger.refresh();
        }, 400);

        return () => {
            cancelAnimationFrame(rafId);
            window.clearTimeout(timerId);
        };
    }, [isLoading]);

    const handlePreloaderComplete = useCallback(() => {
        setIsLoading(false);
    }, []);

    if (isLoading) {
        return <Preloader onComplete={handlePreloaderComplete} />;
    }

    return (
        <div className="relative">
            <Navigation />
            <main>
                <HeroSection />
                <AboutSection />
                <ProjectsSection />
                <CareerSection />
                <ContactSection />
            </main>
            <FooterSection />
        </div>
    );
};

export default Index;
