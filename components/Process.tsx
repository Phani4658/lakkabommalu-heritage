
import React from 'react';

const Process: React.FC = () => {
  const steps = [
    { 
      id: "01", 
      title: "Wood Selection", 
      desc: "Sourcing soft Ankudu wood that is sustainable and ideal for precision carving." 
    },
    { 
      id: "02", 
      title: "Lathe Turning", 
      desc: "Craftsmen use a hand-held lathe (Karasu) to shape the wood into rounded forms." 
    },
    { 
      id: "03", 
      title: "Lacquer Application", 
      desc: "Color is applied by pressing a lacquer stick against the rotating wooden object." 
    },
    { 
      id: "04", 
      title: "Natural Finishing", 
      desc: "Polishing with Mogali leaves to achieve the signature mirror-like luster." 
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="font-heading text-4xl mb-4">The Making of Lakka Toys</h2>
        <p className="text-beige/70 max-w-2xl mx-auto italic font-light">
          A meditative process that transforms raw wood into vibrant treasures through speed, friction, and skill.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {steps.map((step, idx) => (
          <div key={idx} className="relative group">
            {/* Connector arrow — centered in the gap with -right-3 (half of gap-6) */}
            {idx < steps.length - 1 && (
              <div className="hidden lg:block absolute top-7 -right-3 z-10 text-accent-orange/50 pointer-events-none">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                  <path d="M3 0L14 7L3 14V0Z"/>
                </svg>
              </div>
            )}
            <div className="p-8 border border-beige/20 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/20 group h-full"
              style={{background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)'}}>
              {/* Step number with circle */}
              <div className="w-14 h-14 rounded-full border-2 border-accent-orange/50 flex items-center justify-center mb-6 group-hover:bg-accent-orange group-hover:border-accent-orange transition-all">
                <span className="text-xl font-heading text-accent-orange group-hover:text-white transition-colors">{step.id}</span>
              </div>
              <h3 className="font-heading text-xl mb-3 text-beige">{step.title}</h3>
              <p className="text-sm text-beige/70 leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-3xl overflow-hidden border-4 border-beige/15 shadow-2xl relative">
        <div className="absolute inset-0 bg-gradient-to-t from-lacquer-red/60 via-transparent to-transparent z-10"></div>
        <img
          src="/assets/making.png"
          alt="Etikoppaka artisan"
          className="w-full object-cover h-[420px]"
        />
        <div className="absolute bottom-8 left-10 z-20">
          <p className="text-beige font-heading text-2xl mb-1">Heritage in Every Turn</p>
          <p className="text-beige/70 text-sm italic">Generations of craft, alive today in Etikoppaka</p>
        </div>
      </div>
    </div>
  );
};

export default Process;
