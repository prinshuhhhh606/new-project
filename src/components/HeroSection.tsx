import { motion, useReducedMotion, useInView } from "framer-motion";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef, useState, useEffect } from "react";

// Typing effect component
const TypingWord = ({ words }: { words: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[currentIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseDuration = 2000;

    if (!isDeleting && displayText === currentWord) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
      } else {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex, words]);

  return (
    <span className="inline-block min-w-[200px] text-left">
      <span className="bg-gradient-to-r from-teal-300 to-teal-400 bg-clip-text text-transparent">
        {displayText}
      </span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        className="inline-block w-[3px] h-[0.9em] bg-teal-400 ml-1 align-middle"
      />
    </span>
  );
};

// Floating particles background
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-teal-400/30 rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
          }}
          transition={{
            duration: 10 + Math.random() * 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });

  const rotatingRoles = [
    "React Developer",
    "Frontend Engineer",
    "Web Developer",
  ];

  const handleScrollDown = () => {
    window.scrollTo({
      top: window.innerHeight - 80,
      behavior: "smooth",
    });
  };

  const handleContactClick = () => {
    const element = document.querySelector("#contact");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-navy-900"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-800/50 to-navy-900" />
      
      {/* Vignette effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050B1A_70%)]" />
      
      {/* Subtle teal glow accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-3xl" />

      {/* Floating particles */}
      {!shouldReduceMotion && <FloatingParticles />}

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {/* Greeting Badge */}
          {/* <motion.div variants={itemVariants} className="flex justify-center">
            <span className="text-sm font-medium text-teal-400 tracking-wide">
              👋 Hello, I'm
            </span>
          </motion.div> */}

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white"
          >
            Prince Rathore
            <br />
            <TypingWord words={rotatingRoles} />
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            Enthusiastic and motivated CSE graduate building <span className="font-semibold text-white">modern web applications</span>
            with React.js, JavaScript, HTML, CSS, and Java. Passionate about creating responsive, user-friendly interfaces.
          </motion.p>

          {/* Stats badges */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-6 pt-2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <span className="text-lg font-bold text-white">B.Tech</span>
              <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">CSE Graduate</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              <span className="text-lg font-bold text-white">2+</span>
              <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Projects Built</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4"
          >
            <Button
              size="lg"
              className="h-14 px-10 text-base font-semibold bg-teal-500 hover:bg-teal-600 text-white border-0 rounded-full shadow-lg shadow-teal-500/25 transition-all duration-300 hover:shadow-teal-500/40 hover:scale-[1.02]"
              onClick={handleContactClick}
            >
              Get In Touch
            </Button>

            {/* Download Resume with Preview */}
            <div className="relative group">
              {/* <a
                href="/Prince Rathore - Resume.pdf"
                download
                className="inline-flex items-center gap-2 h-14 px-10 text-base font-semibold rounded-full bg-white/5 border-2 border-white/10 text-gray-300 hover:text-white hover:border-teal-400/50 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02]"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Download Resume</span>
              </a> */}

              {/* <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="bg-navy-800 border-2 border-teal-400/50 rounded-xl shadow-2xl p-4 w-[300px]">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-white font-semibold text-sm">Resume Preview</h4>
                    <span className="text-xs text-gray-400">PDF</span>
                  </div>
                  <div className="bg-white rounded-lg overflow-hidden h-[400px]">
                    <img
                      src="/resume-preview.jpg"
                      alt="Resume Preview"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-xs text-gray-400 text-center mt-3">
                    Click button to download full resume PDF
                  </p>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-4 h-4 bg-navy-800 border-r-2 border-b-2 border-teal-400/50 rotate-45"></div>
              </div> */}
            </div>
          </motion.div>
            {/* <Button
              size="lg"
              onClick={() => {
                const element = document.querySelector("#projects");
                if (element) {
                  const offset = 80;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - offset;
                  window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth",
                  });
                }
              }}
              className="h-14 px-8 text-base font-semibold rounded-full border-2 border-white/20 bg-transparent text-white hover:bg-white/10 hover:border-white/30 transition-all duration-300"
            >
              View My Work
            </Button> */}
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-4 pt-8"
          >
            {[
              { icon: Github, href: "https://github.com/" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/" },
              { icon: Mail, href: "mailto:prinshuhhhh@gmail.com" },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-teal-400 hover:border-teal-400/50 transition-all"
                whileHover={{ scale: 1.1, y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <social.icon className="h-5 w-5" />
              </motion.a>
            ))}
          </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-0 right-0 flex justify-center"
        >
          <button
            onClick={handleScrollDown}
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-full p-2"
            aria-label="Scroll down"
          >
            <ChevronDown className="h-6 w-6 text-gray-500 animate-bounce group-hover:text-white transition-colors" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
