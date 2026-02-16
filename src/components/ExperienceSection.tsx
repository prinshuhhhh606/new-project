import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, GraduationCap } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

export function ExperienceSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Full Stack Developer Intern",
      company: "Amstech Incorporation Private Limited",
      period: "Jul 2024 - Jan 2025",
      location: "India",
      description: "Completed Full Stack Developer Internship gaining hands-on experience on real client projects under the guidance of Mr. Anshul Sharma (CTO & Co-Founder).",
      achievements: [
        "Gained hands-on experience in Java (J2SE/J2EE), MySQL, and Angular",
        "Worked on real client projects under industry mentorship",
        "Applied full-stack development skills to deliver production-ready solutions",
      ],
      technologies: ["Java (J2SE/J2EE)", "MySQL", "Angular"],
    },
  ];

  const education = {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science Engineering",
    icon: GraduationCap,
  };

  return (
    <section id="experience" ref={sectionRef} className="py-12 bg-navy-900 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Experience & Education
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-teal-500 rounded-full mx-auto" />
            <p className="text-gray-400 max-w-2xl mx-auto">
              My professional journey and academic background
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-2 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-400 via-teal-500 to-transparent transform -translate-x-1/2" />

            {/* Experience Items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.company}
                  variants={itemVariants}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-2 md:left-1/2 w-4 h-4 rounded-full bg-teal-500 border-4 border-navy-900 transform -translate-x-1/2 mt-2" />

                  {/* Content */}
                  <div className={`flex-1 pl-8 md:pl-0 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <motion.div
                      className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-400/50 transition-all group"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      {/* Header */}
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                          <Calendar className="h-4 w-4" />
                          <span>{exp.period}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-teal-400 font-medium">
                          <Briefcase className="h-4 w-4" />
                          <span>{exp.company}</span>
                        </div>
                        <p className="text-gray-400 text-sm">{exp.location}</p>
                      </div>

                      {/* Description */}
                      <p className="text-gray-400 text-sm leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div className="space-y-2 mb-4">
                        <h4 className="text-white font-semibold text-sm">Key Achievements:</h4>
                        <ul className={`space-y-1 text-gray-400 text-sm ${index % 2 === 0 ? "md:text-right" : ""}`}>
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className={`text-teal-400 flex-shrink-0 ${index % 2 === 0 ? "md:order-2" : ""}`}>•</span>
                              <span className="flex-1">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-400 border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}

              {/* Education Card */}
              <motion.div
                variants={itemVariants}
                className="relative flex flex-col md:flex-row gap-8 md:flex-row-reverse"
              >
                {/* Timeline dot */}
                <div className="absolute left-2 md:left-1/2 w-4 h-4 rounded-full bg-teal-500 border-4 border-navy-900 transform -translate-x-1/2 mt-2" />

                {/* Content */}
                <div className="flex-1 pl-8 md:pl-12">
                  <motion.div
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-400/50 transition-all group"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-teal-400 font-medium">
                        <GraduationCap className="h-5 w-5" />
                        <span className="text-sm uppercase tracking-wider">Education</span>
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors">
                        {education.degree}
                      </h3>
                      <p className="text-gray-400 text-sm">{education.field}</p>
                    </div>
                  </motion.div>
                </div>

                {/* Empty space */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
