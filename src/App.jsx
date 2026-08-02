import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroLoader from './components/IntroLoader.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import CursorGlow from './components/CursorGlow.jsx';
import Nav from './components/Nav.jsx';
import MobileMenu from './components/MobileMenu.jsx';
import Hero from './components/Hero.jsx';
import FaceFocus from './components/FaceFocus.jsx';
import Story from './components/Story.jsx';
import BrideJourney from './components/BrideJourney.jsx';
import Services from './components/Services.jsx';
import Gallery from './components/Gallery.jsx';
import Lightbox from './components/Lightbox.jsx';
import Testimonials from './components/Testimonials.jsx';
import Booking from './components/Booking.jsx';
import Footer from './components/Footer.jsx';
import ThreadDivider from './components/ThreadDivider.jsx';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    if (!introDone) return; // intro loader manages overflow itself
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen, introDone]);

  return (
    <>
      <AnimatePresence>
        {!introDone && <IntroLoader onDone={() => setIntroDone(true)} />}
      </AnimatePresence>

      <ProgressBar />
      <CursorGlow />
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MobileMenu open={menuOpen} setOpen={setMenuOpen} />

      <Hero />
      <ThreadDivider />
      <FaceFocus />
      <Story />
      <ThreadDivider />
      <BrideJourney />
      <Services />
      <ThreadDivider />
      <Gallery setLightbox={setLightbox} />
      <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
      <Testimonials />
      <Booking />
      <Footer />
    </>
  );
}
