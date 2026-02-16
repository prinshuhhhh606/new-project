import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Palette, Rocket, Users } from "lucide-react";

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

export function AboutSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const highlights = [
    {
      icon: Code,
      title: "Quick Learner",
      description: "Fast at picking up new technologies and frameworks to deliver results",
    },
    {
      icon: Palette,
      title: "Problem Solver",
      description: "Strong analytical skills to tackle coding challenges effectively",
    },
    {
      icon: Rocket,
      title: "Self-Motivated",
      description: "Dedicated and driven to continuously improve and grow as a developer",
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborating effectively in teams and communicating ideas clearly",
    },
  ];

  return (
    <section id="about" ref={sectionRef} className="py-12 bg-navy-800 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
      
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
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-teal-500 rounded-full mx-auto" />
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Hello! I'm <span className="text-white font-semibold">Prince Rathore</span>, an enthusiastic and motivated 
                  Computer Science Engineering graduate from Indore, India. I have a strong foundation in web development 
                  and programming, with skills in React.js, JavaScript, HTML, CSS, and Core Java.
                </p>
                <p>
                  I recently completed my Full Stack Developer Internship at Amstech Incorporation Pvt. Ltd., 
                  where I gained hands-on experience with Java (J2SE/J2EE), MySQL, and Angular, 
                  working on real client projects under industry mentorship.
                </p>
                <p>
                  I'm passionate about building responsive, user-friendly web applications and constantly learning 
                  new technologies. Whether it's building music streaming apps, virtual assistants, 
                  or implementing dynamic interfaces, I love turning ideas into reality through code.
                </p>
              </div>
            </motion.div>

            {/* Highlights Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((highlight) => (
                <motion.div
                  key={highlight.title}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-400/50 transition-all group"
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className="w-12 h-12 rounded-lg bg-teal-500/20 flex items-center justify-center mb-4 group-hover:bg-teal-500/30 transition-colors">
                    <highlight.icon className="h-6 w-6 text-teal-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2">{highlight.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{highlight.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
