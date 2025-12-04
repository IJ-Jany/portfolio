import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import ProjectDetails from "./components/ProjectDetails";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SendMessage from "./components/SendMessage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <About />
            <Skills />
            <Education />
            <Projects />
            <Contact />
            <SendMessage/>
            <Footer />
          </>
        } />

        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
