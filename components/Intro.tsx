
import React from 'react';

const Intro: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-16">
      <div className="flex-1">
        <h2 className="font-heading text-4xl text-lacquer-red mb-8">A Legacy of Luster</h2>
        <div className="space-y-6 text-lg text-lacquer-red/90 leading-relaxed font-light">
          <p>
            Etikoppaka is a small village on the banks of the Varaha River in Andhra Pradesh. For centuries, our artisans have been transforming simple <span className="font-semibold italic">Ankudu</span> wood into vibrant objects of joy.
          </p>
          <p>
            Known as <span className="font-semibold">Lakka Bommalu</span>, these toys are unique for their natural lacquer finish. The lacquer is derived from resinous secretions of insects, which is then blended with organic dyes made from turmeric, seeds, and barks.
          </p>
          <p>
            Unlike modern plastic toys, every piece we create is a result of <span className="font-semibold">manual lathe-turning</span>, where the artisan's hands feel every curve, ensuring a warmth that only human touch can provide.
          </p>
        </div>
      </div>
      <div className="flex-1 relative">
        {/* Decorative frame layers */}
        <div className="absolute -inset-3 bg-gradient-to-br from-accent-orange/30 to-lacquer-red/20 rounded-3xl"></div>
        <div className="absolute -inset-1.5 bg-beige rounded-2xl"></div>
        <img
          src="/assets/legacy.png"
          alt="Artisan working on lathe"
          className="relative rounded-2xl shadow-2xl w-full"
        />
        {/* Decorative corner circles */}
        <div className="absolute -top-6 -right-6 w-20 h-20 border-4 border-accent-orange/40 rounded-full pointer-events-none"></div>
        <div className="absolute -bottom-6 -left-6 w-28 h-28 border-4 border-lacquer-red/25 rounded-full pointer-events-none"></div>
        {/* Stat badge */}
        <div className="absolute -bottom-8 -right-8 bg-lacquer-red text-beige p-5 rounded-2xl shadow-xl flex flex-col items-center z-10 border-4 border-beige">
          <span className="font-heading text-2xl">GI</span>
          <span className="text-[10px] uppercase tracking-widest font-bold text-beige/80">Tagged</span>
        </div>
      </div>
    </div>
  );
};

export default Intro;
