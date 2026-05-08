import React from 'react';
import { AnimatedSection } from './ui/AnimatedSection';
import { GlassCard } from './ui/GlassCard';
import { Quote } from 'lucide-react';

export default function TestimonialsSection() {
    const testimonials = [
        { name: "Arun Kumar", desc: "The tech and ambiance are extraordinary. Totally painless root canal and great follow-up.", rating: 5 },
        { name: "Priya Lakshmi", desc: "Best dental clinic in Tirupur. The glassmorphism vibe isn't just on the site, their clinic feels like the future!", rating: 5 },
        { name: "Deepak S.", desc: "Dr. Pragatheesh was incredibly professional. Really clean, premium, and well-managed care.", rating: 5 }
    ];

    return (
        <AnimatedSection id="testimonials" className="bg-white/[0.02]">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Patient <span className="text-clinic-cyan neon-glow">Stories</span></h2>
                <p className="text-lg text-white/70 max-w-2xl mx-auto">
                    Hear from those who have experienced our zero-gravity comfort zone.
                </p>
            </div>

            <div className="flex gap-6 overflow-x-auto pb-10 px-4 md:px-0 scrollbar-hide snap-x">
                {testimonials.map((test, idx) => (
                    <GlassCard key={idx} delay={idx * 0.2} className="min-w-[300px] md:min-w-[400px] flex-shrink-0 snap-center relative">
                        <Quote className="absolute top-6 right-6 w-12 h-12 text-clinic-cyan/10" />
                        <div className="flex gap-1 mb-6">
                            {[...Array(test.rating)].map((_, i) => (
                                <svg key={i} className="w-5 h-5 text-clinic-cyan" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>
                        <p className="text-white/80 leading-relaxed mb-8 italic">"{test.desc}"</p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-clinic-cyan to-clinic-purple" />
                            <h4 className="font-bold">{test.name}</h4>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </AnimatedSection>
    );
}
