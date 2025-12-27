import { useInView } from '../hooks/useInView';

const skills = [
  'Adobe Premiere Pro',
  'Adobe After Effects',
  'Photoshop',
  'Script Writing',
  'Voice Over',
  'YouTube Content Strategy'
];

export default function Skills() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 md:py-32 px-4 md:px-6">
      <div className={`max-w-4xl mx-auto transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 md:mb-16 text-center">
          Skills & Tools
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`p-4 md:p-6 text-center backdrop-blur-md bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-400/15 rounded-xl hover:border-purple-400/30 hover:scale-[1.02] hover:bg-purple-500/15 transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.2)] ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <p className="text-xs md:text-sm text-gray-300 font-light">{skill}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
