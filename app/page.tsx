import SpaceBackground from "./components/SpaceBackground";
import Planets from "./components/Planets";
import ShootingStars from "./components/ShootingStars";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Stats from "./components/Stats";
import Projects from "./components/Projects";
import Terminal from "./components/Terminal";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {

  return (
    <>
      <SpaceBackground />
      <Planets />
      <ShootingStars />
      <Navbar />
      <Hero />
      <About />
      <Terminal />
      <Skills />
      <Stats />
      <Experience />
      <Projects />
      <Certificates />
      <Contact />
      <Footer />
    </>
  );
}