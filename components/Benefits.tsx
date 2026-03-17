
import React from 'react';

const WhyDirect: React.FC = () => {
  const benefits = [
    { title: "Direct Artisan Support", text: "Proceeds go directly to the carving families in Etikoppaka." },
    { title: "Non-Factory Made", text: "Each item has slight variations that tell the story of its making." },
    { title: "Toxic-Free Play", text: "Absolutely no chemical paints. Safe for children and the planet." },
    { title: "Sustainable Roots", text: "Made from soft-wood trees that are replanted in local groves." },
  ];

  return (
    <div className="bg-white/50 rounded-[40px] p-12 md:p-20 border-2 border-dashed border-lacquer-red/20">
      <div className="text-center mb-16">
        <h2 className="font-heading text-4xl text-lacquer-red mb-4">Why Buy Direct</h2>
        <p className="text-lacquer-red/60 font-medium">Authenticity meets ethical commerce.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-16 gap-y-12">
        {benefits.map((benefit, idx) => (
          <div key={idx} className="flex gap-6 items-start">
            <div className="flex-shrink-0 w-12 h-12 bg-accent-orange/10 rounded-full flex items-center justify-center text-accent-orange">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h3 className="font-heading text-xl text-lacquer-red mb-2">{benefit.title}</h3>
              <p className="text-lacquer-red/70 font-light leading-relaxed">{benefit.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyDirect;
