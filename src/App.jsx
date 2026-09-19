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
      <Header />
      <main>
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