import { useState, useEffect } from 'react';

const navItems = [
  { id: 'hero', label: 'Profile' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Services' },
  { id: 'work', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' }
];

export default function Navigation() {
  const [activeId, setActiveId] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      let currentSection = 'hero';

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            currentSection = item.id;
          }
        }
      }

      setActiveId(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-3 md:py-4' : 'py-4 md:py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className={`flex items-center justify-center backdrop-blur-md rounded-2xl transition-all duration-500 ${
          isScrolled
            ? 'bg-black/30 border border-purple-500/20 shadow-2xl shadow-purple-950/20'
            : 'bg-black/10 border border-purple-500/10'
        }`}>
          <div className="flex gap-1 md:gap-2 p-2 overflow-x-auto md:overflow-x-visible md:justify-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 md:px-6 py-2 md:py-3 text-xs md:text-sm font-light transition-all duration-300 rounded-xl group whitespace-nowrap flex-shrink-0 ${
                  activeId === item.id
                    ? 'text-purple-200'
                    : 'text-gray-400 hover:text-purple-300'
                }`}
              >
                <span className="relative z-10">{item.label}</span>

                {activeId === item.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-purple-500/10 rounded-xl" />
                )}

                <div className={`absolute inset-0 rounded-xl transition-all duration-300 ${
                  activeId !== item.id ? 'group-hover:bg-purple-500/10' : ''
                }`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
