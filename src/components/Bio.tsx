import { useInView } from '../hooks/useInView';

export default function Bio() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0F] via-purple-950/5 to-[#0B0B0F]" />

      <div className={`relative z-10 max-w-3xl mx-auto transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
          I'm a video editor and content creator who handles the complete creative process — from scripting and shooting to voice-over and final edits. My focus is on clean visuals, strong pacing, and storytelling that keeps viewers engaged.
        </p>
      </div>
    </section>
  );
}
