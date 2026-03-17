
import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-beige/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img src="/assets/logo.png" alt="Lakka Bomalu Logo" className="w-[200px] h-[40px] object-cover rounded-full" />
        </div>

        <div className="hidden md:flex gap-10 items-center font-medium uppercase text-sm tracking-widest text-lacquer-red pt-5">
          <a href="#about" className="hover:text-accent-orange transition-colors">Our Story</a>
          <a href="#collections" className="hover:text-accent-orange transition-colors">Collections</a>
          <a href="#craft" className="hover:text-accent-orange transition-colors">The Craft</a>
          <a href="#artisans" className="hover:text-accent-orange transition-colors">Artisans</a>
          <button className="bg-accent-orange text-white px-6 py-2 rounded-full hover:bg-lacquer-red transition-all shadow-sm">
            Shop Now
          </button>
        </div>
        
        {/* Mobile Menu Icon (Visual Only for this demo) */}
        <div className="md:hidden text-lacquer-red">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
