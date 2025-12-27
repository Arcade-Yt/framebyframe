import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen pt-20 md:pt-24 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-950/20 via-[#0B0B0F] to-[#0B0B0F]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Stories That Speak.<br />
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              Edits That Shine.
            </span>
          </h1>
        </div>

        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-base md:text-xl text-gray-400 mb-8 md:mb-12 font-light">
            Video Editor • YouTube Creator • Visual Storyteller
          </p>
        </div>

        <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button
            onClick={scrollToWork}
            className="group relative px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full hover:scale-105 transition-all duration-300 hover:shadow-[0_0_60px_rgba(139,92,246,0.5)] font-light text-sm md:text-base"
          >
            View My Work
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-purple-500/50" />
      </div>
    </section>
  );
}
