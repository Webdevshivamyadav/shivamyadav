import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, MessageCircle, Instagram, Facebook, Twitter, Linkedin, ChevronDown } from "lucide-react";
import ShivamImage from '../../public/shivam.jpg'
const roles = ["Full Stack Developer", "UI/UX Designer", "Web Developer", "Problem Solver"];
import shivamCv from '../../public/shivam_yadav- SDE.pdf'
const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/dev.shivamyadav/", label: "Instagram", color: "hover:text-pink-500" },
    { icon: Facebook, href: "https://www.facebook.com/people/Shivam-Yadav/", label: "Facebook", color: "hover:text-blue-500" },
    { icon: Twitter, href: "https://twitter.com/dev_shivamYadav", label: "Twitter", color: "hover:text-sky-500" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/dev-shivam-yadav/", label: "LinkedIn", color: "hover:text-blue-600" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(330, 100%, 50%, 0.15) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(190, 100%, 50%, 0.15) 0%, transparent 70%)",
        }}
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-muted-foreground">Available for work</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-display font-bold leading-tight"
              >
                Hi,
              </motion.h1>
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-display font-bold leading-tight"
              >
                I'm <span className="gradient-text text-glow">Shivam Yadav</span>
              </motion.h1>
              <motion.div variants={itemVariants} className="h-20">
                <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground/90">
                  {displayText}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="text-primary ml-1"
                  >
                    |
                  </motion.span>
                </h2>
              </motion.div>
            </div>

            <motion.p
              variants={itemVariants}
              className="text-muted-foreground text-lg max-w-md"
            >
              Crafting digital experiences that blend creativity with cutting-edge technology.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <motion.a
                href={shivamCv}
                target="_blank"
                className="btn-primary flex items-center gap-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={20} className="group-hover:animate-bounce" />
                <span className="relative z-10">Download CV</span>
              </motion.a>
              <motion.a
                href="https://api.whatsapp.com/send?phone=919368680034&text=Hello,%20I%20have%20a%20question."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle size={20} className="group-hover:rotate-12 transition-transform" />
                Hire Me
              </motion.a>
            </motion.div>

            <motion.div variants={itemVariants} className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-full glass flex items-center justify-center text-muted-foreground ${social.color} transition-all duration-300`}
                  whileHover={{ scale: 1.2, y: -5, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1 }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Animated Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative flex justify-center lg:justify-end"
          >
          
            <div className="relative">
              {/* Multiple rotating rings */}
              <motion.div
                className="absolute -inset-12 border border-primary/10 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -inset-8 border border-accent/10 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -inset-4 border-2 border-dashed border-primary/20 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              />

              {/* Floating dots on orbits */}
              <motion.div
                className="absolute -top-4 left-1/2 w-3 h-3 bg-primary rounded-full shadow-lg shadow-primary/50"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "center 200px" }}
              />
              <motion.div
                className="absolute top-1/2 -right-4 w-2 h-2 bg-accent rounded-full shadow-lg shadow-accent/50"
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "-150px center" }}
              />

              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full blur-3xl scale-75" />

              {/* Main avatar container */}
              <motion.div
                className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, hsl(330, 100%, 43%, 0.3), hsl(190, 100%, 50%, 0.3))",
                  padding: "4px",
                }}
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-card to-background flex items-center justify-center overflow-hidden">
                  <motion.span
                    className="text-8xl md:text-9xl font-display font-bold gradient-text"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <img src={ShivamImage} alt="" />
                  </motion.span>
                </div>
              </motion.div>

              {/* Floating badges */}
              <motion.div
                className="absolute -left-4 top-1/4 glass-strong px-4 py-2 rounded-full text-sm"
                animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              >
                <span className="gradient-text font-semibold">React.js</span>
              </motion.div>
              <motion.div
                className="absolute -right-4 top-1/3 glass-strong px-4 py-2 rounded-full text-sm"
                animate={{ y: [0, 10, 0], x: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              >
                <span className="gradient-text-accent font-semibold">Node.js</span>
              </motion.div>
              <motion.div
                className="absolute left-1/4 -bottom-4 glass-strong px-4 py-2 rounded-full text-sm"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 1.5 }}
              >
                <span className="text-foreground font-semibold">MongoDB</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
      >
        <span className="text-xs tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;
