import { useInView } from '../hooks/useInView';

export default function About() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 md:py-32 px-4 md:px-6">
      <div className={`max-w-4xl mx-auto transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 md:mb-12">About</h2>

        <div className="space-y-4 md:space-y-6 text-base md:text-lg text-gray-300 leading-relaxed font-light">
          <p className="font-semibold text-white">
            I'm Md Sahil, a video editor and content creator.
          </p>

          <p>
            I was a Senior Video Editor at India Eat Mania, a YouTube channel with over 8 million subscribers. For more than 2 years, I worked on the complete creative process — from conceptualizing and scripting to final edits and optimization. Using a combination of creativity, technical skill, and strategic storytelling, I helped shape and elevate the channel's content, contributing to its growth and audience engagement.
          </p>

          <p>
            Beyond that, I've collaborated with clients professionally through Upwork, delivering custom video edits and content solutions. My approach has always been the same: clean visuals, intentional pacing, and storytelling that resonates. I use Adobe Premiere Pro and After Effects to create polished, platform-optimized content that serves its purpose without unnecessary complexity.
          </p>
        </div>
      </div>
    </section>
  );
}
