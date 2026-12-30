import { motion } from "framer-motion";
import { useState } from "react";
import { TransitionLink } from "./RouteTransition";

// The typed intro only plays once per visit
let introPlayed = false;

// Each button hovers in the colours of the page it opens
const HOVER = {
  route: "hover:bg-[#b6ff3c] hover:text-[#0b1433]",
  comic: "hover:bg-[#ffd600] hover:text-black",
  physio: "hover:bg-[#074264]",
  vr: "hover:bg-[#d7263d]",
  kitchen: "hover:bg-[#ffc21a] hover:text-[#3a1508]",
};

// Wave animation component for the heading
const WaveText = ({ text, className }: { text: string; className: string }) => {
  const letters = text.split("");
  
  const container = {
    hidden: { opacity: 0 },
    visible: () => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.05 }
    })
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 200,
      }
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 200,
      }
    }
  };

  return (
    <motion.h1
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          variants={child}
          style={{ display: "inline-block" }}
          whileHover={{
            y: -5,
            transition: { type: "spring", stiffness: 300 }
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.h1>
  );
};

// Typing animation component for subheading
const TypingText = ({ text, className }: { text: string; className: string }) => {
  const [displayText, setDisplayText] = useState(introPlayed ? text : "");
  const [isComplete, setIsComplete] = useState(introPlayed);
  const [animationStarted, setAnimationStarted] = useState(false);

  const startTyping = () => {
    if (animationStarted || isComplete) return;
    
    setAnimationStarted(true);
    let index = 0;
    
    const typeChar = () => {
      if (index < text.length) {
        index += 4;
        setDisplayText(text.slice(0, index));
        setTimeout(typeChar, 20);
      } else {
        setIsComplete(true);
        introPlayed = true;
      }
    };
    
    setTimeout(typeChar, 150);
  };

  return (
    <motion.p
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ 
        opacity: 1,
        transition: { duration: 0.2 }
      }}
      onViewportEnter={startTyping}
      viewport={{ once: true }}
    >
      {displayText}
      {!isComplete && animationStarted && (
        <motion.span
          className="inline-block w-0"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
        >
          |
        </motion.span>
      )}
      {/* Holds the full height from the start, so typing never pushes the cards down */}
      <span className="invisible">{text.slice(displayText.length)}</span>
    </motion.p>
  );
};

export default function Project() {
  const [showProjects, setShowProjects] = useState(introPlayed);

  const projects = [
    {
      id: 1,
      title: "Pratishtha College Festival Website",
      description: "A platform for managing college festivals, with event registration, secure payments, role-based access and an admin panel for users and events. (This project is live and under maintenance)",
      tech: ["NextJs", "Node.js", "Express", "MongoDB"],
      type: "Full Stack",
      category: "Event Management , registration",
      page: "/projects/pratishtha",
      pageLabel: "Pratishtha",
      theme: "comic" as const
    },
    {
      id: 2,
      title: "Physiotherapy Clinic",
      description: "Comprehensive clinic management system with appointment booking and patient management.",
      tech: ["React","TailwindCss", "API Integration"],
      type: "Frontend",
      category: "Healthcare",
      page: "/projects/physiocuro",
      pageLabel: "PhysioCuro",
      theme: "physio" as const
    },
    {
      id: 3,
      title: "TagAlong Ride Pooling",
      description: "Preference-aware ride pooling that matches riders on the same route and splits fares by the segments each one uses. (This project is being built)",
      tech: ["Flutter", "Node.js", "PostgreSQL", "Solidity"],
      type: "In Progress",
      category: "Mobility",
      page: "/projects/tagalong",
      pageLabel: "TagAlong",
      theme: "route" as const
    },
    {
      id: 4,
      title: "MediVerse VR Medical Training",
      description: "A VR prototype for exploring 3D anatomy and practising basic laparoscopic skills, with deep learning assessment proposed for a later stage. (This project is being built)",
      tech: ["Unity", "C#", "Deep Learning"],
      type: "In Progress",
      category: "VR, Healthcare",
      page: "/projects/mediverse",
      pageLabel: "MediVerse",
      theme: "vr" as const
    },
    {
      id: 5,
      title: "Kitchen Chaos",
      description: "A 3D cooking game with order generation, recipe validation and scoring, plus difficulty levels I added to the course project it began as. Its page has a small version you can play.",
      tech: ["Unity", "C#"],
      type: "Game",
      category: "Cooking, Order Management",
      page: "/projects/kitchen-chaos",
      pageLabel: "Kitchen Chaos",
      theme: "kitchen" as const
    }
  ];

  return (
    <motion.div 
      data-nav-theme="light"
      className="min-h-screen pt-28 pb-20 bg-white relative z-10"
      id="projectsection"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      onViewportEnter={() => setShowProjects(true)}
    >
      <div className="max-w-6xl mx-auto px-6">
        <WaveText 
          text="My Projects"
          className="text-4xl md:text-6xl font-bold text-center mb-8 text-black"
        />
        <TypingText 
          text="Explore my work across full-stack web platforms, healthcare, ride pooling, 3D games and VR training. Each project combines solid engineering with user-centered design."
          className="text-base sm:text-lg text-gray-600 text-center max-w-2xl mx-auto mb-8 md:mb-16"
        />
        
        {/* Project grid with slide-in animation */}
        <motion.div 
          className="flex md:grid md:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-8 -mx-6 px-6 py-4 md:mx-0 md:p-0 snap-x snap-mandatory scroll-px-6 md:snap-none overflow-x-auto scrollbar-hide md:overflow-visible"
          initial={{ opacity: 0, x: -100 }}
          animate={showProjects ? { 
            opacity: 1, 
            x: 0,
            transition: { 
              duration: 0.45, 
              ease: "easeOut"
            }
          } : {}}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 h-auto border border-gray-200 hover:shadow-xl transition-shadow duration-300 flex-shrink-0 snap-start w-[86%] sm:w-[48%] md:w-auto md:last:col-span-2 ${
                index < 3 ? "lg:col-span-2" : "lg:col-span-3 lg:last:col-span-3"
              }`}
              initial={{ opacity: 0, x: -50 }}
              animate={showProjects ? {
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.4,
                  delay: index * 0.07,
                  ease: "easeOut"
                }
              } : {}}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Project Type Badge */}
              <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  project.type === 'Full Stack' 
                    ? 'bg-blue-100 text-blue-800' 
                    : project.type === 'In Progress'
                      ? 'bg-[#b6ff3c] text-[#0b1433]'
                      : project.type === 'Game'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-green-100 text-green-800'
                }`}>
                  {project.type}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-700">
                  {project.category}
                </span>
              </div>

              {/* Project Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {project.title}
              </h3>

              {/* Project Description */}
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="mb-4">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Project Button */}
              <div className="mt-auto pt-4">
              <TransitionLink
                href={project.page}
                label={project.pageLabel}
                theme={project.theme}
                className={`block w-full bg-black text-white text-center py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${HOVER[project.theme]}`}
              >
                View Project
              </TransitionLink>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Swipe indicator for mobile */}
        <motion.div 
          className="md:hidden flex justify-center items-center gap-2 mt-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          <motion.svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{ x: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </motion.svg>
          <p className="text-gray-500 text-sm font-medium">Swipe to see more</p>
        </motion.div>
      </div>
    </motion.div>
  );
}