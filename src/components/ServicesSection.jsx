import React from 'react';
import { AnimatedSection } from './ui/AnimatedSection';
import { GlassCard } from './ui/GlassCard';
import { Activity, Zap, Smile, Asterisk, Sparkles, UserPlus } from 'lucide-react';

export default function ServicesSection() {
    const services = [
        { name: "Teeth Cleaning", icon: <Sparkles className="w-6 h-6 text-clinic-cyan" /> },
        { name: "Root Canal", icon: <Activity className="w-6 h-6 text-clinic-purple" /> },
        { name: "Dental Implants", icon: <Zap className="w-6 h-6 text-clinic-cyan" /> },
        { name: "Smile Designing", icon: <Smile className="w-6 h-6 text-clinic-purple" /> },
        { name: "Braces & Aligners", icon: <Asterisk className="w-6 h-6 text-clinic-cyan" /> },
        { name: "Pediatric Dentistry", icon: <UserPlus className="w-6 h-6 text-clinic-purple" /> },
    ];

    return (
        <AnimatedSection id="services" className="bg-white/[0.02]">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Premium <span className="text-clinic-cyan neon-glow">Services</span></h2>
                <p className="text-lg text-white/70 max-w-2xl mx-auto">
                    Comprehensive dental treatments engineered for your exact needs.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, idx) => (
                    <GlassCard key={idx} delay={idx * 0.1} className="flex items-center gap-4 group">
                        <div className="p-4 rounded-xl glass border-white/10 group-hover:bg-clinic-cyan/20 group-hover:border-clinic-cyan/30 transition-all duration-300">
                            {service.icon}
                        </div>
                        <h3 className="text-xl font-semibold tracking-wide text-white/90 group-hover:text-white transition-colors">{service.name}</h3>
                    </GlassCard>
                ))}
            </div>
        </AnimatedSection>
    );
}
