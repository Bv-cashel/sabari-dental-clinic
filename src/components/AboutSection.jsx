import React from 'react';
import { AnimatedSection } from './ui/AnimatedSection';
import { GlassCard } from './ui/GlassCard';
import { Shield, Award, Clock } from 'lucide-react';

export default function AboutSection() {
    const cards = [
        {
            icon: <Award className="w-8 h-8 text-clinic-cyan" />,
            title: "Premium Quality",
            desc: "Using state-of-the-art technology to deliver uncompromised precision."
        },
        {
            icon: <Shield className="w-8 h-8 text-clinic-cyan" />,
            title: "Patient First",
            desc: "We ensure extreme comfort and safety, keeping our patients at the core."
        },
        {
            icon: <Clock className="w-8 h-8 text-clinic-cyan" />,
            title: "Timely Care",
            desc: "Efficient appointments and treatments, valuing your precise schedule."
        }
    ];

    return (
        <AnimatedSection id="about">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-clinic-cyan to-white neon-glow">Sabari Dental Clinic</span>
                </h2>
                <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
                    Located in the heart of Tirupur, we blend advanced medical science with a futuristic approach to give you the perfect smile.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20">
                {cards.map((card, idx) => (
                    <GlassCard key={idx} delay={idx * 0.2} className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 rounded-full bg-clinic-cyan/10 flex items-center justify-center mb-6 neon-box-glow border border-clinic-cyan/20">
                            {card.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                        <p className="text-white/60 leading-relaxed font-light">{card.desc}</p>
                    </GlassCard>
                ))}
            </div>
        </AnimatedSection>
    );
}
