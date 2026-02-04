import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./components/Hero";
import About from "./components/About";
import Research from "./components/Research";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Technical from "./components/Technical";
import Publications from "./components/Publications";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Research />
              <Experience />
              <Education />
              <Technical />
              <Publications />
              <Contact />
            </>
          }
        />
    
        <Route path="/about" element={<About />} />
        <Route path="/research" element={<Research />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/education" element={<Education />} />
        <Route path="/technical" element={<Technical />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}
