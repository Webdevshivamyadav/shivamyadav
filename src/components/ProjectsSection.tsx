import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, BookOpen, Utensils, ShoppingBag, TreePine, Play } from "lucide-react";

const projects = [
  {
    title: "Invertis Library",
    description: "A student-centric platform providing previous year question papers, notes, and academic resources for streamlined studying.",
    icon: BookOpen,
    gradient: "from-blue-500 to-cyan-500",
    tags: ["React", "Node.js", "MongoDB"],
    link: "#",
    github: "#",
  },
  {
    title: "Foodie Reels",
    description: "Modern food ordering platform with video content. Taste, watch, order, and enjoy your favorite dishes.",
    icon: Play,
    gradient: "from-orange-500 to-red-500",
    tags: ["Next.js", "Prisma", "PostgreSQL"],
    link: "#",
    github: "#",
  },
  {
    title: "DelishBite",
    description: "Seamless food ordering platform connecting customers with restaurants. Features real-time tracking and secure payments.",
    icon: Utensils,
    gradient: "from-pink-500 to-rose-500",
    tags: ["React", "Express", "Stripe"],
    link: "#",
    github: "#",
  },
  {
    title: "Slack E-commerce",
    description: "Full-featured online shopping platform with product filtering, cart functionality, and payment gateway integration.",
    icon: ShoppingBag,
    gradient: "from-purple-500 to-indigo-500",
    tags: ["React", "Redux", "Node.js"],
    link: "#",
    github: "#",
  },
  {
    title: "Wood Design Studio",
    description: "Meticulously crafted UI/UX solution for wood design businesses. Showcasing craftsmanship with elegant visuals.",
    icon: TreePine,
    gradient: "from-amber-500 to-yellow-500",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "#",
    github: "#",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-subheading">My Work</p>
          <h2 className="section-heading">
            Creative & Unique
            <br />
            <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative"
            >
              <motion.div
                className="card-glass h-full relative overflow-hidden"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Animated gradient background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0`}
                  animate={{ opacity: hoveredIndex === index ? 0.1 : 0 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Shimmer effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: hoveredIndex === index ? "100%" : "-100%" }}
                  transition={{ duration: 0.6 }}
                />

                <div className="relative z-10 p-6">
                  {/* Icon with gradient background */}
                  <motion.div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-6 shadow-lg`}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <project.icon className="w-7 h-7 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-display font-bold mb-3 group-hover:gradient-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <motion.a
                      href={project.link}
                      className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                      whileHover={{ x: 3 }}
                    >
                      <ExternalLink size={16} />
                      Demo
                    </motion.a>
                    <motion.a
                      href={project.github}
                      className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                      whileHover={{ x: 3 }}
                    >
                      <Github size={16} />
                      Code
                    </motion.a>
                  </div>
                </div>

                {/* Corner decorations */}
                <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full border border-primary/10 group-hover:border-primary/30 group-hover:scale-125 transition-all duration-500" />
                <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full border border-primary/10 group-hover:border-primary/30 group-hover:scale-125 transition-all duration-500 delay-100" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View all projects button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#"
            className="btn-outline inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects
            <ExternalLink size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
