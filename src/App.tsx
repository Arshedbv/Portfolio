import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Portfolio from "./components/Portfolio";
import FAQ from "./components/FAQ";
import Testimonials from "./components/Testimonials";
import Experience from "./components/Experience";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <FAQ />
        {/* <Testimonials /> */}
        <Experience />
      </main>
      <Footer />
    </div>
  );
}
