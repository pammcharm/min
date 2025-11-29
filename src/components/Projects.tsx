import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "Real-Time Chat Application",
      description: "A distributed peer-to-peer chat system built with WebSockets and Node.js, featuring end-to-end encryption and real-time message synchronization.",
      tech: ["React", "Node.js", "WebSockets", "Express"],
      liveUrl: "#",
      githubUrl: "#",
      gradient: "from-primary to-secondary",
    },
    {
      title: "Task Management Platform",
      description: "A full-stack productivity app with Firebase integration, featuring real-time collaboration, task prioritization, and analytics dashboard.",
      tech: ["React", "Firebase", "Material-UI", "Charts.js"],
      liveUrl: "#",
      githubUrl: "#",
      gradient: "from-secondary to-accent",
    },
    {
      title: "Desktop File Manager",
      description: "Cross-platform desktop application built with Electron, featuring advanced file operations, cloud sync, and custom UI themes.",
      tech: ["Electron", "React", "Node.js", "SQLite"],
      liveUrl: "#",
      githubUrl: "#",
      gradient: "from-accent to-primary",
    },
    {
      title: "Network Monitoring Tool",
      description: "System monitoring application with real-time network analysis, packet inspection, and performance metrics visualization.",
      tech: ["Python", "React", "Socket.io", "D3.js"],
      liveUrl: "#",
      githubUrl: "#",
      gradient: "from-primary to-accent",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="projects" ref={ref} className="py-24 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full" />
          <p className="text-xl text-muted-foreground mt-6 max-w-2xl mx-auto">
            Real-world applications built with modern technologies and engineering best practices
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={item}
              className="glass-card p-8 group hover:scale-[1.02] transition-all duration-300 relative overflow-hidden"
            >
              {/* Animated gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />

              <div className="relative z-10 space-y-6">
                {/* Project Header */}
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="glass-card border-primary/30 hover:border-primary/60 hover:neon-glow transition-all duration-300 flex items-center gap-2"
                    asChild
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="glass-card border-secondary/30 hover:border-secondary/60 hover:neon-glow-violet transition-all duration-300 flex items-center gap-2"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      Source Code
                    </a>
                  </Button>
                </div>
              </div>

              {/* Corner Accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">
            More projects available on my GitHub profile
          </p>
          <Button
            variant="outline"
            size="lg"
            className="glass-card border-accent/30 hover:border-accent/60 hover:neon-glow-cyan transition-all duration-300"
            asChild
          >
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5" />
              View All Projects
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
