
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const HeritageChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: 'Namaste! I am your Lakka Bomalu assistant. Ask me anything about our heritage, toys, or the artisans of Etikoppaka.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are a warm, knowledgeable heritage assistant for LAKKA BOMALU, an authentic Indian brand specializing in Etikoppaka wooden lacquer toys from Andhra Pradesh. 
          Your tone should be handcrafted, cultural, and artisan-driven. 
          Encourage direct purchase to support local families. 
          Focus on: 
          - Etikoppaka heritage (Ankudu wood, GI-tag).
          - Natural lacquer process (resinous lacquer, botanical dyes).
          - Play and education through traditional toys like spinning tops, nesting dolls.
          - The artisans' skill and generations-old techniques.
          Avoid sounding corporate or clinical. Use Indian greetings like 'Namaste'. Keep answers concise (2-3 sentences).`,
        },
      });

      const botText = response.text || "Forgive me, my connection to the village is a bit weak today. Please try again.";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "Namaste. I'm having a bit of trouble connecting right now. Let me try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="bg-beige border-2 border-lacquer-red rounded-2xl shadow-2xl w-80 sm:w-96 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-lacquer-red text-beige p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-beige rounded-full flex items-center justify-center text-lacquer-red font-heading">L</div>
              <span className="font-heading tracking-wide">Heritage Guide</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-beige/70 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div ref={scrollRef} className="h-80 overflow-y-auto p-4 space-y-4 bg-[#FCD8A4]/30">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-accent-orange text-white rounded-tr-none' 
                    : 'bg-white text-lacquer-red border border-lacquer-red/10 rounded-tl-none shadow-sm'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl shadow-sm text-lacquer-red/50 animate-pulse">
                  The artisan is thinking...
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-lacquer-red/10 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about our craft..."
                className="flex-1 bg-beige/20 border border-lacquer-red/20 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-accent-orange text-lacquer-red"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-lacquer-red text-beige p-2 rounded-lg hover:bg-accent-orange transition-colors disabled:opacity-50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-lacquer-red text-beige p-4 rounded-full shadow-2xl hover:bg-accent-orange transition-all hover:scale-110 flex items-center gap-3 border-4 border-beige animate-bounce"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <span className="font-heading hidden sm:inline uppercase text-sm tracking-widest">Guide</span>
        </button>
      )}
    </div>
  );
};

export default HeritageChatbot;
