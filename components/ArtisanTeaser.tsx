
import React from 'react';

const ArtisanTeaser: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row-reverse items-center gap-16">
      <div className="flex-1">
        <h2 className="font-heading text-4xl text-lacquer-red mb-8">Meet the Keepers of the Craft</h2>
        <p className="text-lg text-lacquer-red/90 leading-relaxed font-light mb-8">
          Every Lakka Bommalu is shaped by skilled artisans whose families have practiced this craft for generations. It takes years of training to master the coordination between the lathe speed and the pressure of the lacquer stick.
        </p>
        <blockquote className="border-l-4 border-accent-orange pl-6 py-2 mb-10 italic text-xl text-lacquer-red/70 font-medium">
          "When we turn the lathe, we aren't just shaping wood. We are spinning the stories of our ancestors into every toy."
          <footer className="text-sm mt-4 text-accent-orange font-bold uppercase tracking-widest">— Shri R. Chari, Master Artisan</footer>
        </blockquote>
        <button className="bg-accent-orange text-white px-8 py-4 rounded-lg font-bold hover:bg-lacquer-red transition-all shadow-lg">
          Meet the Artisans
        </button>
      </div>
      <div className="flex-1 w-full relative pb-10 pr-10">
        {/* Decorative frame */}
        <div className="absolute inset-0 border-4 border-accent-orange/25 rounded-3xl translate-x-4 translate-y-4"></div>
        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
          <img
            src="/assets/artisians.png"
            alt="Artisan in traditional attire"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-lacquer-red/30 to-transparent"></div>
        </div>
        {/* Floating Stat Cards */}
        <div className="absolute -bottom-2 -right-2 bg-beige p-6 rounded-2xl shadow-xl border border-lacquer-red/10 flex flex-col items-center">
          <span className="text-3xl font-heading text-lacquer-red">400+</span>
          <span className="text-xs uppercase font-bold text-accent-orange tracking-wider">Years of Heritage</span>
        </div>
        <div className="absolute top-4 -left-4 bg-lacquer-red text-beige p-5 rounded-2xl shadow-xl flex flex-col items-center">
          <span className="text-2xl font-heading">GI</span>
          <span className="text-[10px] uppercase tracking-widest font-bold text-beige/80">Certified</span>
        </div>
      </div>
    </div>
  );
};

export default ArtisanTeaser;
