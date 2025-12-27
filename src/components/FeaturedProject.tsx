import { useInView } from '../hooks/useInView';
import { Play } from 'lucide-react';

export default function FeaturedProject() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-32 px-6">
      <div className={`max-w-6xl mx-auto transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">
          Featured Project
        </h2>

        <div className="group relative overflow-hidden rounded-3xl border border-purple-400/15 hover:border-purple-400/35 backdrop-blur-md bg-purple-500/5 transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_0_80px_rgba(139,92,246,0.3)] hover:bg-purple-500/10">
          <div className="aspect-video bg-gradient-to-br from-purple-950/30 to-black flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />

            <div className="relative z-10 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-purple-500/30 backdrop-blur-md border border-purple-400/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-purple-500/40 transition-all duration-300">
                <Play className="w-8 h-8 text-purple-200 ml-1" fill="currentColor" />
              </div>
            </div>
          </div>

          <div className="p-10 backdrop-blur-md bg-gradient-to-br from-purple-500/10 to-transparent">
            <p className="text-lg md:text-xl text-gray-300 font-light leading-relaxed">
              A fast-paced YouTube product review edited for clarity, pacing, and viewer retention, with clean visuals and intentional sound design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
