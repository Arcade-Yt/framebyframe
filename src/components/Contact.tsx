import { useInView } from '../hooks/useInView';
import { useState } from 'react';

export default function Contact() {
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section ref={ref} className="py-24 md:py-32 px-4 md:px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0F] via-purple-950/10 to-[#0B0B0F]" />

      <div className={`relative z-10 max-w-3xl mx-auto transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 md:mb-6 text-center">
          Let's create something meaningful
        </h2>

        <p className="text-base md:text-xl text-gray-400 mb-8 md:mb-12 text-center font-light">
          Ready to bring your vision to life
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-6 py-4 backdrop-blur-md bg-purple-500/10 border border-purple-400/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-400/50 focus:bg-purple-500/15 transition-all duration-300"
              required
            />
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-6 py-4 backdrop-blur-md bg-purple-500/10 border border-purple-400/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-400/50 focus:bg-purple-500/15 transition-all duration-300"
              required
            />
          </div>

          <div>
            <textarea
              name="message"
              placeholder="Tell me about your project"
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className="w-full px-6 py-4 backdrop-blur-md bg-purple-500/10 border border-purple-400/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-400/50 focus:bg-purple-500/15 transition-all duration-300 resize-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-xl hover:scale-[1.02] transition-all duration-300 hover:shadow-[0_0_60px_rgba(139,92,246,0.5)] font-light"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
