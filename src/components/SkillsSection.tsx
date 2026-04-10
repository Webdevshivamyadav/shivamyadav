import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Download, Code, Database, Layout, Server } from "lucide-react";
import shivamCv from '../../public/shivam_yadav- SDE.pdf'
const skills = [
  { name: "JavaScript", percentage: 90, icon: Code, color: "from-yellow-400 to-orange-500" },
  { name: "Node.js & Express", percentage: 90, icon: Server, color: "from-green-400 to-emerald-500" },
  { name: "React & Next.js", percentage: 85, icon: Layout, color: "from-cyan-400 to-blue-500" },
  { name: "MongoDB & SQL", percentage: 80, icon: Database, color: "from-purple-400 to-indigo-500" },
];

const technologies = [
  "HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js",
  "Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST API", "GraphQL",
  "Git", "Docker", "AWS", "Tailwind CSS", "Framer Motion", "Redux"
];

const CircularProgress = ({ 
  percentage, 
  name, 
  icon: Icon, 
  color, 
  index 
}: { 
  percentage: number; 
  name: string; 
  icon: React.ElementType;
  color: string; 
  index: number;
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (count / 100) * circumference;

  useEffect(() => {
    if (isInView) {
      const timer = setInterval(() => {
        setCount((prev) => {
          if (prev >= percentage) {
            clearInterval(timer);
            return percentage;
          }
          return prev + 1;
        });
      }, 20);
      return () => clearInterval(timer);
    }
  }, [isInView, percentage]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="flex flex-col items-center group"
    >
      <div className="relative w-36 h-36">
        {/* Glow effect */}
        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${color} opacity-20 blur-xl group-hover:opacity-40 transition-opacity`} />
        
        <svg className="w-full h-full -rotate-90 relative z-10" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="6"
            fill="none"
            className="text-muted/30"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            stroke={`url(#gradient-${name.replace(/\s/g, '')})`}
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: strokeDashoffset,
            }}
          />
          <defs>
            <linearGradient id={`gradient-${name.replace(/\s/g, '')}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(330, 100%, 50%)" />
              <stop offset="100%" stopColor="hsl(190, 100%, 50%)" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Icon className="w-6 h-6 text-primary mb-1" />
          <span className="text-2xl font-display font-bold gradient-text">
            {count}%
          </span>
        </div>
      </div>
      
      <motion.p
        className="mt-4 text-sm font-medium text-muted-foreground text-center group-hover:text-foreground transition-colors"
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
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />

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
                name={skill.name}
                icon={skill.icon}
                color={skill.color}
                index={index}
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
              My expertise covers responsive UI design, dynamic interactions, and robust backend development.
            </p>

            {/* Technology tags */}
            <div className="flex flex-wrap gap-2 py-4">
              {technologies.slice(0, 12).map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-3 py-1 text-xs font-medium rounded-full glass hover:border-primary/50 transition-all cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>

            <motion.a
              href={shivamCv}
              target="_blank"
              className="btn-primary inline-flex items-center gap-2 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download size={20} className="group-hover:animate-bounce" />
              <span className="relative z-10">Download CV</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
