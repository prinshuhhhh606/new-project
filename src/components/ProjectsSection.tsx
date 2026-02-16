import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
};

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured: boolean;
}

export function ProjectsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const projects: Project[] = [
    {
      title: "Spotify-Type Music Streaming Web App",
      description: "Developed a music streaming web app similar to Spotify using React.js. Implemented play, pause, and playlist management features. Designed responsive and user-friendly interface using HTML & CSS. Applied JavaScript for dynamic functionality and smooth user experience.",
      image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&h=600&fit=crop",
      tags: ["React.js", "JavaScript", "HTML", "CSS"],
      featured: true,
    },
    {
      title: "Virtual Assistant (Google Assistant Type)",
      description: "Created a virtual assistant application similar to Google Assistant. Implemented voice command recognition and response features. Used JavaScript logic to process commands and generate responses. Focused on automation and interactive user experience.",
      image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=800&h=600&fit=crop",
      tags: ["JavaScript", "Web APIs", "HTML", "CSS"],
      featured: true,
    },
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-12 bg-navy-800 relative overflow-hidden">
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
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-teal-400 to-teal-500 rounded-full mx-auto" />
            <p className="text-gray-400 max-w-2xl mx-auto">
              A selection of my work showcasing modern web technologies and solutions
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {projects.map((project) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-teal-400/50 transition-all"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden bg-gray-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-transparent opacity-80" />
                  {project.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/50 backdrop-blur-sm">
                      <span className="text-xs font-semibold text-teal-400">Featured</span>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-400 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    {project?.github &&  
                    <Button
                    size="sm"
                      className="flex-1 rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:border-white/30 border-2"
                      onClick={() => window.open(project?.github, "_blank")}
                      >
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                    }
                    {project?.demo &&
                    <Button
                      size="sm"
                      className="flex-1 rounded-full bg-teal-500 hover:bg-teal-600 text-white"
                      onClick={() => window.open(project.demo, "_blank")}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </Button>
                    }
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
