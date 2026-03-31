import React from "react";
import "@/App.css";
import { portfolioData } from "./data/mock";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App bg-black text-white">
      <Navigation />
      
      <main id="home">
        <Hero data={portfolioData.personal} stats={portfolioData.stats} />
        <About data={portfolioData.personal} />
        <Skills data={portfolioData.skills} />
        <Projects data={portfolioData.projects} />
        <Experience data={portfolioData.experience} />
        <Education 
          education={portfolioData.education} 
          certifications={portfolioData.certifications} 
        />
        <Contact data={portfolioData.personal} />
      </main>
      
      <Footer data={portfolioData.personal} />
      <Toaster />
    </div>
  );
}

export default App;
