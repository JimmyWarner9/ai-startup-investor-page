import Header from './components/Header';
import Hero from './components/Hero';
import VideoSection from './components/VideoSection';
import DeckSection from './components/DeckSection';
import ExploreSection from './components/ExploreSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <>
      <a className="skip-to-main" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <VideoSection />
        <ExploreSection />
        <DeckSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;