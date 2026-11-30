import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Skills from "@/components/home/Skills";
import Projects from "@/components/projects/Projects";
import Blog from "@/components/blog/Blog";
import Achievements from "@/components/home/Achievements";
import Experience from "@/components/home/Experience";
import Services from "@/components/services/Services";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Blog />
      <Achievements />
      <Experience />
      <Services />
      <Contact />
      <Footer />
    </main>
  );
}
