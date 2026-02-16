import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SiReact, SiJavascript, SiHtml5, SiCss3 } from "react-icons/si";
import { FaJava } from "react-icons/fa";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

export function SkillsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React.js", icon: SiReact, color: "#61DAFB" },
        { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
        { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
        { name: "CSS3", icon: SiCss3, color: "#1572B6" },
      ],
    },
    {
      title: "Programming",
      skills: [
        { name: "Core Java", icon: FaJava, color: "#ED8B00" },
      ],
    },
    {
      title: "Concepts",
      skills: [
        { name: "OOP Basics", icon: SiJavascript, color: "#F7DF1E" },
        { name: "DOM Manipulation", icon: SiHtml5, color: "#E34F26" },
        { name: "Responsive Design", icon: SiCss3, color: "#1572B6" },
      ],
    },
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-12 bg-navy-900 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Skills & Technologies
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-teal-500 rounded-full mx-auto" />
            <p className="text-gray-400 max-w-2xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="space-y-6"
              >
                <h3 className="text-xl font-semibold text-white text-center">
                  {category.title}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-4">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-400/50 transition-all cursor-pointer"
                      whileHover={{ y: -5, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <div className="flex flex-col items-center gap-3">
                        <skill.icon
                          className="h-12 w-12 transition-all group-hover:scale-110"
                          style={{ color: skill.color }}
                        />
                        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors text-center">
                          {skill.name}
                        </span>
                      </div>
                      {/* Glow effect on hover */}
                      <div 
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity blur-xl"
                        style={{ backgroundColor: skill.color }}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
