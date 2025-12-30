import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Palette, Code2, Shield, Sparkles, Zap, Globe } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating visually appealing, user-friendly, and intuitive designs to enhance user experience.",
    gradient: "from-pink-500 to-rose-500",
    delay: 0,
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "Building responsive and high-performance web applications using modern technologies.",
    gradient: "from-cyan-500 to-blue-500",
    delay: 0.1,
  },
  {
    icon: Shield,
    title: "API Development",
    description: "Creating secure and scalable APIs while optimizing applications for speed and performance.",
    gradient: "from-purple-500 to-indigo-500",
    delay: 0.2,
  },
  {
    icon: Globe,
    title: "Web Applications",
    description: "End-to-end web solutions from concept to deployment with modern frameworks.",
    gradient: "from-green-500 to-emerald-500",
    delay: 0.3,
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Optimizing applications for maximum speed and best practices implementation.",
    gradient: "from-yellow-500 to-orange-500",
    delay: 0.4,
  },
  {
    icon: Sparkles,
    title: "Creative Solutions",
    description: "Innovative problem-solving with cutting-edge technologies and creative thinking.",
    gradient: "from-violet-500 to-purple-500",
    delay: 0.5,
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -10 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.p
            className="section-subheading"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            My Expertise
          </motion.p>
          <motion.h2
            className="section-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            Providing a Wide Range of
            <br />
            <span className="gradient-text">Web Development Services</span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group perspective-1000"
            >
              <motion.div
                className="card-glass h-full relative overflow-hidden"
                whileHover={{ 
                  y: -10,
                  rotateX: 5,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Animated gradient border on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-10`} />
                  <div className="absolute inset-[1px] bg-card rounded-2xl" />
                </div>

                <div className="relative z-10 p-6">
                  {/* Icon with animated background */}
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg relative overflow-hidden`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/20"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                    />
                    <service.icon className="w-8 h-8 text-white relative z-10" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-display font-bold mb-3 group-hover:gradient-text transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {service.description}
                  </p>

                  {/* Hover indicator */}
                  <motion.div
                    className="mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    <span className="text-sm font-medium">Learn more</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.div>
                </div>

                {/* Decorative elements */}
                <motion.div
                  className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full border border-primary/10"
                  whileHover={{ scale: 1.2, borderColor: "hsl(330, 100%, 43%, 0.3)" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
