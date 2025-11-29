import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { name: "Python", category: "Backend", color: "from-primary to-primary/60" },
    { name: "JavaScript", category: "Frontend", color: "from-secondary to-secondary/60" },
    { name: "React", category: "Frontend", color: "from-accent to-accent/60" },
    { name: "Express", category: "Backend", color: "from-primary to-primary/60" },
    { name: "Node.js", category: "Backend", color: "from-secondary to-secondary/60" },
    { name: "Firebase", category: "Backend", color: "from-accent to-accent/60" },
    { name: "Electron", category: "Desktop", color: "from-primary to-primary/60" },
    { name: "HTML/CSS", category: "Frontend", color: "from-secondary to-secondary/60" },
    { name: "Networking", category: "Systems", color: "from-accent to-accent/60" },
    { name: "Peer-to-Peer", category: "Systems", color: "from-primary to-primary/60" },
    { name: "Sockets", category: "Systems", color: "from-secondary to-secondary/60" },
    { name: "Distributed Systems", category: "Systems", color: "from-accent to-accent/60" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 },
  };

  return (
    <section id="skills" ref={ref} className="py-24 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-secondary to-accent mx-auto rounded-full" />
          <p className="text-xl text-muted-foreground mt-6 max-w-2xl mx-auto">
            A diverse toolkit spanning frontend, backend, and systems programming
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={item}
              className="glass-card p-6 group hover:scale-105 transition-all duration-300 cursor-pointer relative overflow-hidden"
              whileHover={{ y: -5 }}
            >
              {/* Animated gradient background on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              />
              
              {/* Neon glow effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} blur-xl`} />
              </div>

              <div className="relative z-10">
                <div className="text-center space-y-2">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{skill.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="glass-card p-8 max-w-2xl mx-auto">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Always learning and expanding my skillset. Currently exploring advanced distributed systems 
              concepts and modern web technologies. Open to new challenges and opportunities to grow.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
