import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import SkillsSection from "@/components/SkillsSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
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
      </Helmet>

      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Navbar />
        <main>
          <HeroSection />
          <ServicesSection />
          <SkillsSection />
          <AboutSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
