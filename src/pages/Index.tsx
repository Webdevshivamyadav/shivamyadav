import { Helmet } from "react-helmet-async";
import Preloader from "@/components/Preloader";
import ParticleBackground from "@/components/ParticleBackground";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import SkillsSection from "@/components/SkillsSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Shivam Yadav | Full Stack Developer & UI/UX Designer</title>
        <meta
          name="description"
          content="Portfolio of Shivam Yadav - A creative Full Stack Developer specializing in modern web applications, UI/UX design, and innovative digital solutions."
        />
        <meta name="keywords" content="Shivam Yadav, Full Stack Developer, Web Developer, UI/UX Designer, React, Node.js, Portfolio" />
        <meta name="author" content="Shivam Yadav" />
        <meta property="og:title" content="Shivam Yadav | Full Stack Developer" />
        <meta property="og:description" content="Creative Full Stack Developer specializing in modern web applications" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <ParticleBackground />

      <div className="min-h-screen bg-background text-foreground overflow-x-hidden relative">
        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <ServicesSection />
          <SkillsSection />
          <AboutSection />
          <ProjectsSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
