import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, ArrowRight } from "lucide-react";
import shivamImage from '../../public/shivam.jpg';
const stats = [
  { number: "20+", label: "Projects Completed" },
  { number: "15+", label: "Happy Clients" },
  { number: "100%", label: "Dedication" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main image container */}
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl rotate-6" />
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-muted to-card border border-border/50 aspect-square flex items-center justify-center">
                  <span className="text-9xl font-display font-bold gradient-text">
                    <img src={shivamImage} alt="" />
                  </span>
                </div>
              </div>

              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute -bottom-6 -right-6 lg:right-0 glass-strong rounded-2xl p-6 animate-pulse-glow"
              >
                <span className="text-4xl font-display font-bold gradient-text">2+</span>
                <p className="text-muted-foreground text-sm mt-1">Years of<br />Experience</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="section-subheading">About Me</p>
            <h2 className="section-heading">
              Transforming Ideas into
              <br />
              <span className="gradient-text">Digital Reality</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Namaste! I'm <span className="text-primary font-semibold">Shivam Yadav</span>, a creative Full Stack Developer with a passion for building innovative web solutions.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My journey in web development has equipped me with expertise in modern technologies like HTML5, CSS3, JavaScript, Node.js, Express.js, Next.js, React.js, MongoDB, and REST APIs.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              I specialize in creating seamless user experiences through clean, efficient code and innovative design solutions. My goal is to contribute to the digital transformation of businesses through technology.
            </p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 py-6"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className="text-3xl font-display font-bold gradient-text"
                  >
                    {stat.number}
                  </motion.span>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="https://api.whatsapp.com/send?phone=919368680034&text=Hello,%20I%20have%20a%20question."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2"
              >
                <MessageCircle size={20} />
                <span className="relative z-10">Hire Me</span>
              </a>
              <a
                href="#contact"
                className="btn-outline flex items-center gap-2"
              >
                Let's Talk
                <ArrowRight size={20} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
