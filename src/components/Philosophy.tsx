import { useInView } from '../hooks/useInView';

export default function Philosophy() {
  const [ref, isInView] = useInView({ threshold: 0.5 });

  return (
    <section ref={ref} className="py-20 px-6">
      <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <p className="text-sm md:text-base text-gray-500 font-light tracking-wider hover:text-purple-400 transition-colors duration-300">
          "Good editing should feel invisible."
        </p>
      </div>
    </section>
  );
}
