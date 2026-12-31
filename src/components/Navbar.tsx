"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", href: "/", section: "home" },
  { name: "About", href: "#about", section: "about" },
  { name: "Project", href: "#projectsection", section: "projectsection" },
  { name: "Experience", href: "#experience", section: "experience" },
  { name: "Connect-me", href: "#contact", section: "contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOnDarkSection, setIsOnDarkSection] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState("home");
  // Set while the page is travelling to a clicked section, so the bar goes
  // straight there instead of stopping at every section on the way.
  const travelling = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const settleIn = (ms: number) => {
    if (travelling.current) clearTimeout(travelling.current);
    travelling.current = setTimeout(() => {
      travelling.current = null;
    }, ms);
  };

  const select = (section: string) => {
    setActive(section);
    settleIn(800);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Match the links to whichever section is behind the navbar
  useEffect(() => {
    const handleScroll = () => {
      const section = document
        .elementsFromPoint(window.innerWidth / 2, 40)
        .map((element) => element.closest<HTMLElement>("[data-nav-theme]"))
        .find(Boolean);

      setIsOnDarkSection(section?.dataset.navTheme === "dark");
      setIsScrolled(window.scrollY > 40);

      if (travelling.current) {
        settleIn(200);
        return;
      }
      const current = navItems.findLast(({ section: id }) => {
        // The Fiverr section has no link of its own, so it counts as Connect-me
        const start = id === "contact" ? "fiverr" : id;
        const top = document.getElementById(start)?.getBoundingClientRect().top;
        return top !== undefined && top <= window.innerHeight * 0.4;
      });
      setActive(current?.section ?? "home");
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Project pages carry their own theme and back link.
  if (pathname.startsWith("/projects/")) return null;

  return (
    <>
      {/* layoutRoot keeps the sliding bar steady while the page scrolls underneath */}
      <motion.nav layoutRoot className={`fixed top-0 left-0 right-0 w-full lg:px-[72px] px-[5%] flex items-center justify-between py-4 z-50 transition-colors duration-300 ${
        !isScrolled && !isMenuOpen
          ? 'bg-transparent'
          : isOnDarkSection
            ? 'bg-black/60 backdrop-blur-md'
            : 'bg-white/85 backdrop-blur-md'
      }`}>
        <Link href="/" className="shrink-0">
          <img src="/Logo.svg" alt="Logo" className="h-12 md:h-16" />
        </Link>
        
        {/* Desktop Menu */}
        <div className="md:flex hidden items-center gap-4 lg:gap-8 relative">
          <div className={`flex items-center lg:gap-1 xl:gap-6 text-lg lg:text-2xl whitespace-nowrap font-medium transition-colors duration-300 ${
            isOnDarkSection ? 'text-white' : 'text-black'
          }`}>
            {navItems.map((item) => (
              <Link 
                key={item.name}
                href={item.href}
                onClick={() => select(item.section)}
                aria-current={active === item.section ? "location" : undefined}
                className={`relative px-2.5 lg:px-4 py-2 transition-colors duration-200 ${
                  isOnDarkSection ? 'text-white hover:text-gray-300' : 'text-black hover:text-black'
                }`}
              >
                {item.name}
                {active === item.section && (
                  <motion.div
                    className={`absolute bottom-1 inset-x-2.5 lg:inset-x-4 h-1 ${
                      isOnDarkSection ? 'bg-white' : 'bg-black'
                    }`}
                    layoutId="underline"
                    style={{ borderRadius: 2 }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 34
                    }}
                  />
                )}
              </Link>
            ))}
          </div>
          
          {/* Resume Button */}
          <Link href="/Tejas Najare Resume.pdf" download>
            <motion.button
              className={`px-6 py-2 border-2 font-semibold rounded-lg transition-all duration-300 ${
                isOnDarkSection
                  ? 'border-white text-white hover:bg-white hover:text-black'
                  : 'border-black text-black hover:bg-black hover:text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Resume
            </motion.button>
          </Link>
        </div>

        {/* Mobile Menu Button and Resume */}
        <div className="md:hidden flex items-center gap-4">
          {/* Resume Button for Mobile */}
          <Link href="/Tejas Najare Resume.pdf" download>
            <motion.button
              className={`px-4 py-2 border-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                isOnDarkSection
                  ? 'border-white text-white hover:bg-white hover:text-black'
                  : 'border-black text-black hover:bg-black hover:text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Resume
            </motion.button>
          </Link>
          
          {/* Hamburger Menu Button */}
          <motion.button
            onClick={toggleMenu}
            className={`flex items-center justify-center w-10 h-10 text-2xl transition-colors duration-300 ${
              isOnDarkSection ? 'text-white' : 'text-black'
            }`}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ rotate: isMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
            </motion.div>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="md:hidden fixed top-20 left-0 right-0 w-full bg-white shadow-lg overflow-hidden z-40"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <motion.div 
              className="flex flex-col items-center gap-4 py-6 text-xl font-medium text-black"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ 
                    duration: 0.3, 
                    delay: 0.1 + index * 0.1,
                    ease: "easeOut" 
                  }}
                  whileHover={{ scale: 1.05, color: "#000000" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link 
                    href={item.href}
                    onClick={() => {
                      select(item.section);
                      toggleMenu();
                    }}
                    className={`block transition-colors duration-200 ${
                      active === item.section ? 'text-black font-bold' : 'text-black'
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
