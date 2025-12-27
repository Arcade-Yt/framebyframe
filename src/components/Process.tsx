import { useInView } from '../hooks/useInView';

const steps = [
  {
    title: 'Script & Structure',
    description: 'Building the narrative foundation and planning each scene'
  },
  {
    title: 'Clean Editing & Pacing',
    description: 'Intentional cuts that maintain flow and viewer engagement'
  },
  {
    title: 'Sound Design & Music',
    description: 'Audio that enhances emotion without overwhelming the story'
  },
  {
    title: 'Final Polish & Delivery',
    description: 'Color grading, optimization, and platform-ready export'
  }
];

export default function Process() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 md:py-32 px-4 md:px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0F] via-purple-950/5 to-[#0B0B0F]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 md:mb-16 text-center">
            How I Turn Raw Footage Into Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`group p-6 md:p-8 backdrop-blur-md bg-gradient-to-br from-purple-500/5 to-transparent border border-purple-400/15 rounded-2xl hover:border-purple-400/30 hover:scale-[1.02] hover:bg-purple-500/10 transition-all duration-300 hover:shadow-[0_0_50px_rgba(139,92,246,0.2)] ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
