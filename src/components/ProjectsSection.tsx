import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, BookOpen, Utensils, ShoppingBag, TreePine } from "lucide-react";

const projects = [
  {
    title: "Invertis Library",
    description: "InvertisLibrary.com is a student-centric platform designed to provide previous year question papers, notes, and additional academic resources.",
    icon: BookOpen,
    gradient: "from-blue-500 to-cyan-500",
    link: "#",
  },
  {
    title: "Foodie Reels",
    description: "Taste. Watch. Order food and Enjoy. A modern food ordering platform with video content.",
    icon: Utensils,
    gradient: "from-orange-500 to-red-500",
    link: "#",
  },
  {
    title: "Food Ordering App",
    description: "DelishBite is a seamless and user-friendly food ordering platform that connects customers with their favorite restaurants.",
    icon: Utensils,
    gradient: "from-pink-500 to-rose-500",
    link: "#",
  },
  {
    title: "E-commerce Website",
    description: "Online shopping platform with product filtering, cart functionality, and secure payment gateway integration.",
    icon: ShoppingBag,
    gradient: "from-purple-500 to-indigo-500",
    link: "#",
  },
  {
    title: "Wood Design",
    description: "A meticulously crafted UI/UX solution tailored for businesses in the wood design industry.",
    icon: TreePine,
    gradient: "from-amber-500 to-yellow-500",
    link: "#",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
              className="group"
            >
              <div className="card-glass h-full relative overflow-hidden">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                {/* Icon with gradient background */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <project.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Link */}
                <motion.a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                  whileHover={{ x: 5 }}
                >
                  View Project
                  <ExternalLink size={16} />
                </motion.a>

                {/* Decorative elements */}
                <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full border border-primary/10 group-hover:border-primary/30 transition-colors" />
                <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full border border-primary/10 group-hover:border-primary/30 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
