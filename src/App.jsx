import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Toast from './components/Toast.jsx';
import CursorLight from './components/CursorLight.jsx';
import Intro from './components/Intro.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Education from './sections/Education.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Internship from './sections/Internship.jsx';
import Certifications from './sections/Certifications.jsx';
import Achievements from './sections/Achievements.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  return (
    // reducedMotion="user" respects the visitor's system accessibility setting.
    <MotionConfig reducedMotion="user">
      <Intro />
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Internship />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <Toast />
      <CursorLight />
    </MotionConfig>
  );
}