
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 bg-[#FCD8A4] dot-texture">
        {/* Glowing orbs */}
        <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-accent-orange/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-lacquer-red/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-beige/60 rounded-full blur-3xl"></div>
        {/* Decorative corner ornaments */}
        <div className="absolute top-24 left-8 w-24 h-24 border-4 border-lacquer-red/15 rounded-full"></div>
        <div className="absolute top-28 left-12 w-14 h-14 border-4 border-accent-orange/20 rounded-full"></div>
        <div className="absolute bottom-20 right-12 w-32 h-32 border-4 border-lacquer-red/10 rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12 pt-20">
        <div className="flex-1 text-center md:text-left">
          <h1 className="font-heading text-5xl md:text-7xl text-lacquer-red leading-tight mb-6">
            Hand-Turned Toys from the Heart of Etikoppaka
          </h1>
          <p className="text-lg md:text-xl text-lacquer-red/80 max-w-xl mb-10 leading-relaxed font-medium">
            Naturally lacquered wooden toys crafted by artisans using generations-old techniques. Bringing India's ancient play tradition to your home.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-accent-orange text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-lacquer-red transition-all transform hover:-translate-y-1 shadow-lg">
              Shop Authentic Toys
            </button>
            <button className="border-2 border-lacquer-red text-lacquer-red px-8 py-4 rounded-lg font-bold text-lg hover:bg-lacquer-red hover:text-white transition-all">
              Explore the Craft
            </button>
          </div>
        </div>

        <div className="flex-1 w-full max-w-lg">
          <div className="relative p-4">
            <div className="absolute inset-0 border-4 border-accent-orange/30 -m-4 rounded-3xl translate-x-4 translate-y-4"></div>
            <img 
              src="/assets/hero.png"
              alt="Etikoppaka Lacquer Toy" 
              className="rounded-2xl shadow-2xl relative z-10 w-full aspect-square object-cover"
            />
            {/* Artistic Badge */}
            <div className="absolute -bottom-6 -left-6 bg-lacquer-red text-beige p-6 rounded-full shadow-xl z-20 flex flex-col items-center justify-center w-32 h-32 text-center border-4 border-beige">
              <span className="text-xs uppercase font-bold tracking-tighter">GI-Tagged</span>
              <span className="font-heading text-lg">CRAFT</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-lacquer-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
