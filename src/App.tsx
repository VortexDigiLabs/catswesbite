import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Works from './components/Works';
import About from './components/About';
import Skills from './components/Skills';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-bg-main min-h-screen text-white font-space selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Works />
        <About />
        <Skills />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
