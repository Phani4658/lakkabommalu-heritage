
import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Highlights from './components/Highlights';
import Collections from './components/Collections';
import Process from './components/Process';
import ArtisanTeaser from './components/ArtisanTeaser';
import WhyDirect from './components/WhyDirect';
import Footer from './components/Footer';
import HeritageChatbot from './components/HeritageChatbot';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-body selection:bg-accent-orange selection:text-white">
      <Navigation />
      
      <main>
        <section id="hero">
          <Hero />
        </section>

        {/* One bold divider strip after the hero */}
        <div className="pattern-strip-1"></div>

        <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
          <Intro />
        </section>

        {/* Highlights: pattern embedded as subtle texture in background */}
        <section id="highlights" className="py-16 relative overflow-hidden" style={{backgroundColor: '#FCD8A4'}}>
          <div className="absolute inset-0" style={{backgroundImage: "url('/assets/pattern3.png')", backgroundRepeat: 'repeat', backgroundSize: '160px', opacity: 0.05}}></div>
          <div className="relative z-10">
            <Highlights />
          </div>
        </section>

        <section id="collections" className="py-20 px-6 max-w-7xl mx-auto">
          <Collections />
        </section>

        {/* One divider strip before transitioning into the dark craft section */}
        <div className="pattern-strip-2"></div>

        <section id="craft" className="py-24 bg-lacquer-red text-beige">
          <Process />
        </section>

        <section id="artisans" className="py-20 px-6 max-w-7xl mx-auto">
          <ArtisanTeaser />
        </section>

        {/* Subtle tonal break between two adjacent beige sections */}
        <div className="h-px bg-gradient-to-r from-transparent via-lacquer-red/20 to-transparent mx-6"></div>

        <section id="direct" className="py-20 px-6 max-w-7xl mx-auto">
          <WhyDirect />
        </section>

        {/* One final strip before the footer */}
        <div className="pattern-strip-1"></div>
      </main>

      <Footer />

      {/* Heritage Chatbot Component powered by Gemini */}
      <HeritageChatbot />
    </div>
  );
};

export default App;
