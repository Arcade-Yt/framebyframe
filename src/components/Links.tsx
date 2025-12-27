import { useInView } from '../hooks/useInView';
import { Youtube, Instagram, Twitter, Mail } from 'lucide-react';

const links = [
  { name: 'YouTube', icon: Youtube, url: '#' },
  { name: 'Instagram', icon: Instagram, url: '#' },
  { name: 'Twitter / X', icon: Twitter, url: '#' },
  { name: 'Email', icon: Mail, url: 'mailto:contact@example.com' }
];

export default function Links() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 md:py-32 px-4 md:px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0F] via-purple-950/5 to-[#0B0B0F]" />

      <div className={`relative z-10 max-w-4xl mx-auto transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 md:mb-16 text-center">
          Connect
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <a
                key={index}
                href={link.url}
                className={`group p-5 md:p-8 backdrop-blur-md bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-400/15 rounded-2xl hover:border-purple-400/30 hover:scale-[1.02] hover:bg-purple-500/15 transition-all duration-300 hover:shadow-[0_0_50px_rgba(139,92,246,0.25)] flex items-center gap-3 md:gap-4 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Icon className="w-5 md:w-6 h-5 md:h-6 text-purple-400 group-hover:text-purple-200 transition-colors duration-300 flex-shrink-0" />
                <span className="text-sm md:text-lg text-gray-300 group-hover:text-white transition-colors duration-300">
                  {link.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
