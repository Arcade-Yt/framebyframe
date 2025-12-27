import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Philosophy from './components/Philosophy';
import Process from './components/Process';
import FeaturedProject from './components/FeaturedProject';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Links from './components/Links';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white overflow-x-hidden">
      <Navigation />
      <div id="hero">
        <Hero />
      </div>
      <div id="about">
        <About />
        <Philosophy />
      </div>
      <div id="process">
        <Process />
      </div>
      <FeaturedProject />
      <div id="work">
        <Portfolio />
      </div>
      <Skills />
      <Links />
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

export default App;
