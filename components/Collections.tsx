
import React from 'react';

const Collections: React.FC = () => {
  const collections = [
    {
      title: "Play Toys",
      desc: "Spinning tops, nesting dolls, and rolling animals designed for imaginative play.",
      img: "/assets/toys.png",
    },
    {
      title: "Heritage & Decor",
      desc: "Traditional figurines, candle stands, and jewelry boxes that bring warmth to your space.",
      img: "/assets/heritage.png",
    }
  ];

  return (
    <div>
      <h2 className="font-heading text-4xl text-lacquer-red text-center mb-16 underline decoration-accent-orange decoration-4 underline-offset-8">
        Featured Collections
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {collections.map((col, idx) => (
          <div key={idx} className="group relative overflow-hidden rounded-3xl shadow-2xl bg-white">
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src={col.img} 
                alt={col.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-lacquer-red via-transparent to-transparent opacity-90"></div>
            <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full">
              <h3 className="font-heading text-3xl text-beige mb-4">{col.title}</h3>
              <p className="text-beige/90 mb-8 max-w-sm font-medium">{col.desc}</p>
              <button className="bg-accent-orange text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-accent-orange transition-all">
                View Collection
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Collections;
