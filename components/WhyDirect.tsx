
import React from 'react';

const WhyDirect: React.FC = () => {
  const benefits = [
    { title: "Direct Artisan Support", text: "Proceeds go directly to the carving families in Etikoppaka." },
    { title: "Non-Factory Made", text: "Each item has slight variations that tell the story of its making." },
    { title: "Toxic-Free Play", text: "Absolutely no chemical paints. Safe for children and the planet." },
    { title: "Sustainable Roots", text: "Made from soft-wood trees that are replanted in local groves." },
  ];

  return (
    <div className="relative">
      {/* Section header */}
      <div className="text-center mb-16">
        <h2 className="font-heading text-4xl text-lacquer-red mb-4">Why Buy Direct</h2>
        <p className="text-lacquer-red/60 font-medium">Authenticity meets ethical commerce.</p>
        <div className="w-20 h-1 bg-accent-orange mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {benefits.map((benefit, idx) => (
          <div key={idx} className="group relative overflow-hidden rounded-2xl p-8 border border-lacquer-red/10 bg-white/60 hover:bg-white/80 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            {/* Decorative corner gradient */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-accent-orange/10 to-transparent rounded-bl-3xl"></div>
            {/* Number badge */}
            <div className="text-5xl font-heading text-lacquer-red/8 absolute bottom-4 right-6 select-none">0{idx + 1}</div>
            {/* Icon */}
            <div className="w-14 h-14 bg-lacquer-red rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-beige" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-heading text-xl text-lacquer-red mb-2">{benefit.title}</h3>
            <p className="text-lacquer-red/70 font-light leading-relaxed text-sm">{benefit.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyDirect;
