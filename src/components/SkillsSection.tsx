import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Download } from "lucide-react";

const skills = [
  { name: "JavaScript", percentage: 90, color: "from-yellow-500 to-orange-500" },
  { name: "Node.js & Express.js", percentage: 90, color: "from-green-500 to-emerald-500" },
  { name: "Next.js & React.js", percentage: 80, color: "from-cyan-500 to-blue-500" },
  { name: "MongoDB & REST API", percentage: 75, color: "from-purple-500 to-indigo-500" },
];

const CircularProgress = ({ percentage, color, name, delay }: { percentage: number; color: string; name: string; delay: number }) => {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="flex flex-col items-center"
    >
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-muted"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            transition={{ duration: 1.5, delay: delay + 0.3, ease: "easeOut" }}
            viewport={{ once: true }}
          />
          <defs>
            <linearGradient id={`gradient-${name}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" className={`stop-color-${color.split(" ")[0]}`} stopColor="#d90166" />
              <stop offset="100%" className={`stop-color-${color.split(" ")[1]}`} stopColor="#00d4ff" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: delay + 0.8 }}
            viewport={{ once: true }}
            className="text-2xl font-display font-bold gradient-text"
          >
            {percentage}%
          </motion.span>
        </div>
      </div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: delay + 0.5 }}
        viewport={{ once: true }}
        className="mt-4 text-sm font-medium text-muted-foreground text-center"
      >
        {name}
      </motion.p>
    </motion.div>
  );
};

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Skills Progress */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-8"
          >
            {skills.map((skill, index) => (
              <CircularProgress
                key={skill.name}
                percentage={skill.percentage}
                color={skill.color}
                name={skill.name}
                delay={index * 0.15}
              />
            ))}
          </motion.div>

          {/* Skill Description */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="section-subheading">My Skills</p>
            <h2 className="section-heading">
              Beautiful & Unique
              <br />
              <span className="gradient-text">Digital Experiences</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              I craft modern, high-performance web applications using the latest technologies.
              My expertise covers responsive UI design, dynamic JavaScript interactions, and backend development.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe in writing clean, efficient code that ensures performance and scalability.
            </p>
            <motion.a
              href="#"
              className="btn-primary inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={20} />
              <span className="relative z-10">Download CV</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
