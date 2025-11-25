'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "ChantSense transformed our stadium atmosphere. The real-time chant detection helped us engage 50,000+ fans like never before. It's a game-changer for sports venues.",
      name: "Marcus Johnson",
      role: "Director of Fan Experience",
      company: "Thunder Arena",
      avatar: "https://i.pravatar.cc/150?img=12",
      logo: "⚡"
    },
    {
      quote: "We've seen a 300% increase in fan participation during matches. ChantSense captures the energy of our crowd and turns it into actionable insights for our marketing team.",
      name: "Sarah Chen",
      role: "VP of Operations",
      company: "Metro Sports Club",
      avatar: "https://i.pravatar.cc/150?img=47",
      logo: "🏟️"
    },
    {
      quote: "The audio analytics are incredibly accurate. We can now measure crowd sentiment, identify trending chants, and create highlight reels automatically. Worth every penny.",
      name: "David Martinez",
      role: "Head of Digital Innovation",
      company: "Champions Stadium",
      avatar: "https://i.pravatar.cc/150?img=33",
      logo: "🏆"
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Trusted by Leading Venues
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            See how sports organizations use ChantSense to amplify fan engagement and capture stadium energy.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-violet-50 rounded-xl mb-6 text-3xl">
                {testimonial.logo}
              </div>
              
              <p className="text-slate-900 text-lg mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <div className="font-semibold text-slate-900">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                  <div className="text-sm text-violet-600 font-medium">{testimonial.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
