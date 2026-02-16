import { motion } from "framer-motion";
import { ComponentType } from "react";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiAngular,
  SiMysql,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { Code2 } from "lucide-react";

interface Skill {
  name: string;
  icon: ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  position: { x: number; y: number };
  size: "sm" | "md" | "lg";
  delay: number;
}

const skills: Skill[] = [
  {
    name: "React.js",
    icon: SiReact,
    color: "#61DAFB",
    bgColor: "bg-white",
    position: { x: 12, y: 65 },
    size: "md",
    delay: 0,
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    color: "#F7DF1E",
    bgColor: "bg-white",
    position: { x: 25, y: 45 },
    size: "md",
    delay: 0.1,
  },
  {
    name: "HTML5",
    icon: SiHtml5,
    color: "#E34F26",
    bgColor: "bg-white",
    position: { x: 38, y: 60 },
    size: "md",
    delay: 0.2,
  },
  {
    name: "CSS3",
    icon: SiCss3,
    color: "#1572B6",
    bgColor: "bg-white",
    position: { x: 52, y: 40 },
    size: "md",
    delay: 0.3,
  },
  {
    name: "Java",
    icon: FaJava,
    color: "#ED8B00",
    bgColor: "bg-white",
    position: { x: 75, y: 55 },
    size: "md",
    delay: 0.4,
  },
  {
    name: "Angular",
    icon: SiAngular,
    color: "#DD0031",
    bgColor: "bg-white",
    position: { x: 85, y: 40 },
    size: "sm",
    delay: 0.5,
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#4479A1",
    bgColor: "bg-white",
    position: { x: 92, y: 65 },
    size: "sm",
    delay: 0.6,
  },
];

const sizeClasses = {
  sm: "w-12 h-12 md:w-14 md:h-14",
  md: "w-14 h-14 md:w-16 md:h-16",
  lg: "w-20 h-20 md:w-24 md:h-24",
};

const iconSizeClasses = {
  sm: "w-5 h-5 md:w-6 md:h-6",
  md: "w-6 h-6 md:w-7 md:h-7",
  lg: "w-10 h-10 md:w-12 md:h-12",
};

interface SkillBubbleProps {
  skill: Skill;
}

function SkillBubble({ skill }: SkillBubbleProps) {
  const IconComponent = skill.icon;

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${skill.position.x}%`,
        top: `${skill.position.y}%`,
        transform: "translate(-50%, -50%)",
      }}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: skill.delay,
        type: "spring",
        stiffness: 200,
      }}
    >
      <motion.div
        className={`${sizeClasses[skill.size]} ${skill.bgColor} rounded-full shadow-lg flex items-center justify-center cursor-pointer group relative`}
        style={{
          boxShadow: `0 4px 20px ${skill.color}20`,
        }}
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 3 + skill.delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.15,
          boxShadow: `0 8px 30px ${skill.color}40`,
        }}
      >
        <span style={{ color: skill.color }}>
          <IconComponent className={iconSizeClasses[skill.size]} />
        </span>
        <motion.div
          className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-xs font-medium text-slate-700 bg-white/90 px-2 py-1 rounded-md shadow-md opacity-0 group-hover:opacity-100 pointer-events-none"
          initial={{ opacity: 0, y: -5 }}
          whileHover={{ opacity: 1, y: 0 }}
        >
          {skill.name}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function CentralHub() {
  return (
    <motion.div
      className="absolute"
      style={{
        left: "60%",
        top: "50%",
        transform: "translate(-50%, -50%)",
      }}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: 0.7,
        type: "spring",
        stiffness: 150,
      }}
    >
      <motion.div
        className="w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center relative"
        style={{
          background:
            "linear-gradient(135deg, rgba(20, 184, 166, 0.9) 0%, rgba(13, 148, 136, 0.95) 100%)",
          boxShadow:
            "0 0 60px rgba(20, 184, 166, 0.4), 0 0 100px rgba(20, 184, 166, 0.2)",
        }}
        animate={{
          scale: [1, 1.05, 1],
          boxShadow: [
            "0 0 60px rgba(20, 184, 166, 0.4), 0 0 100px rgba(20, 184, 166, 0.2)",
            "0 0 80px rgba(20, 184, 166, 0.5), 0 0 120px rgba(20, 184, 166, 0.3)",
            "0 0 60px rgba(20, 184, 166, 0.4), 0 0 100px rgba(20, 184, 166, 0.2)",
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="w-16 h-16 md:w-20 md:h-20 bg-white/90 rounded-full flex items-center justify-center shadow-inner">
          <Code2 className="w-8 h-8 md:w-10 md:h-10 text-teal-500" />
        </div>
      </motion.div>
    </motion.div>
  );
}

function ConnectionPath() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1000 400"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
        </linearGradient>
      </defs>

      <motion.path
        d="M 0,300 Q 150,280 250,220 T 450,180 T 650,200 T 850,140 T 1000,180"
        fill="none"
        stroke="url(#pathGradient)"
        strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />

      <motion.path
        d="M 0,320 Q 200,300 350,250 T 550,220 T 700,240 T 900,180 T 1000,200"
        fill="none"
        stroke="url(#pathGradient)"
        strokeWidth="1.5"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, delay: 0.2, ease: "easeInOut" }}
      />

      <motion.circle r="4" fill="rgba(255,255,255,0.8)">
        <animateMotion
          dur="6s"
          repeatCount="indefinite"
          path="M 0,300 Q 150,280 250,220 T 450,180 T 650,200 T 850,140 T 1000,180"
        />
      </motion.circle>

      <motion.circle r="3" fill="rgba(255,255,255,0.6)">
        <animateMotion
          dur="8s"
          repeatCount="indefinite"
          path="M 0,320 Q 200,300 350,250 T 550,220 T 700,240 T 900,180 T 1000,200"
        />
      </motion.circle>
    </svg>
  );
}

function FloatingParticles() {
  return (
    <>
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-white/20"
          style={{
            left: `${15 + i * 15}%`,
            top: `${30 + (i % 3) * 20}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}

export function SkillsIntegrationSection() {
  return (
    <section
      className="relative py-12 sm:py-12 md:py-12 lg:py-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #a8d4f0 0%, #c4e0f5 25%, #e8d5c4 60%, #f5c9a8 100%)",
      }}
    >
      <FloatingParticles />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3 sm:space-y-4 mb-6 sm:mb-8"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800">
            Tech Stack Ecosystem
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
            Technologies and tools I use to build modern web applications
          </p>
        </motion.div>

        <div className="relative h-[280px] sm:h-[320px] md:h-[350px] lg:h-[400px]">
          <ConnectionPath />

          {skills.map((skill) => (
            <SkillBubble key={skill.name} skill={skill} />
          ))}

          <CentralHub />
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(255,255,255,0.1), transparent)",
        }}
      />
    </section>
  );
}
