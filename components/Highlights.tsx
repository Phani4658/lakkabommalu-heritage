
import React from 'react';
import { Hammer, Leaf, ShieldCheck, MapPin } from 'lucide-react';

const Highlights: React.FC = () => {
  const items = [
    { icon: <Hammer />, title: "100% Handmade", desc: "Every toy is hand-turned on a traditional lathe." },
    { icon: <Leaf />, title: "Natural Lacquer", desc: "Coated with organic resin and botanical dyes." },
    { icon: <ShieldCheck />, title: "GI-Tagged Craft", desc: "Recognized Geographical Indication of Etikoppaka." },
    { icon: <MapPin />, title: "Etikoppaka, India", desc: "Authentic source from the village of artisans." },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {items.map((item, idx) => (
        <div key={idx} className="relative group overflow-hidden rounded-2xl border border-lacquer-red/20 shadow-lg hover:shadow-xl transition-all duration-500">
          {/* Background Pattern Layer */}
          <div className="absolute inset-0 heritage-pattern opacity-40 group-hover:scale-110 transition-transform duration-700"></div>
          
          {/* Content Layer with Overlay for Readability */}
          <div className="relative z-10 card-overlay h-full w-full flex flex-col items-center text-center p-8">
            <div className="w-16 h-16 bg-lacquer-red text-beige rounded-full flex items-center justify-center mb-6 shadow-md transform group-hover:rotate-12 transition-transform">
              {React.cloneElement(item.icon as React.ReactElement, { size: 28 })}
            </div>
            <h3 className="font-heading text-xl text-lacquer-red mb-3 tracking-wide">{item.title}</h3>
            <p className="text-lacquer-red/80 text-sm font-medium leading-relaxed">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Highlights;
