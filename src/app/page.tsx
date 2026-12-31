'use client';

import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import Project from "@/components/Project";
import Experience from "@/components/Experience";
import ProjectTransition from "@/components/ProjectTransition";
import FiverrSection from "@/components/FiverrSection";
import ContactSection from "@/components/ContactSection";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      // Hide after scrolling 100px, or later when the hero is taller than a short screen
      const hero = document.getElementById("home");
      const overflow = hero ? Math.max(0, hero.offsetHeight - window.innerHeight) : 0;
      setIsScrolled(scrollPosition > 100 + overflow);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      
      {/* The hero wrapper anchors the icons and arrow below xl */}
      <div className="relative">
      {/* Social Media Icons - left side on wide screens, bottom of the hero below that */}
      <div className={`absolute xl:fixed left-6 bottom-7 xl:bottom-auto xl:top-1/2 transform xl:-translate-y-1/2 flex xl:flex-col gap-4 xl:gap-6 z-40 transition-all duration-500 ease-in-out ${
        isScrolled ? 'opacity-0 -translate-x-8 pointer-events-none' : 'opacity-100 translate-x-0'
      }`}>
        <a 
          href="https://github.com/macdox" 
          aria-label="GitHub"
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[#363636] hover:text-black transition-colors duration-300 bg-white bg-opacity-90 p-3 rounded-full shadow-lg hover:shadow-xl"
        >
          <i className="fab fa-github text-xl"></i>
        </a>
        <a 
          href="https://linkedin.com/in/tejas-najare" 
          aria-label="LinkedIn"
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[#363636] hover:text-blue-600 transition-colors duration-300 bg-white bg-opacity-90 p-3 rounded-full shadow-lg hover:shadow-xl"
        >
          <i className="fab fa-linkedin text-xl"></i>
        </a>
      </div>

      {/* Scroll Down Indicator - Right Side */}
      <div className={`absolute xl:fixed right-6 bottom-10 xl:bottom-auto xl:top-1/2 transform xl:-translate-y-1/2 flex flex-col items-center space-y-2 z-40 transition-all duration-500 ease-in-out ${
        isScrolled ? 'opacity-0 translate-x-8 pointer-events-none' : 'opacity-100 translate-x-0'
      }`}>
        <span className="hidden xl:block text-gray-800 text-sm font-medium writing-mode-vertical transform rotate-180 mb-4">
          Scroll down
        </span>
        <div className="hidden xl:block w-0.5 h-16 bg-gray-800 opacity-50"></div>
        <i className="fas fa-arrow-down text-gray-800 text-lg animate-bounce"></i>
      </div>
      
      {/* Home page content */}
      <Hero isScrolled={isScrolled}/>
      </div>
      <AboutUs />
      <ProjectTransition />
      <Project/>
      <Experience />
      <FiverrSection />
      <ContactSection />
    </div>
  );
}
