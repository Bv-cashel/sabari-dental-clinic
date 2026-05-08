import React from 'react';
import { AnimatedSection } from './ui/AnimatedSection';
import { GlassCard } from './ui/GlassCard';
import { motion } from 'framer-motion';

export default function DoctorsSection() {
    const doctors = [
        { name: "Dr. Pragatheesh", spec: "Chief Dental Surgeon", initials: "DP" },
        { name: "Dr. Sabarish", spec: "Orthodontist Specialist", initials: "DS" },
        { name: "Dr. Vidya Mani", spec: "Cosmetic Dentist", initials: "VM" }
    ];

    return (
        <AnimatedSection id="doctors">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet Our <span className="text-clinic-purple neon-glow">Specialists</span></h2>
                <p className="text-lg text-white/70 max-w-2xl mx-auto">
                    Our team of expert doctors ensuring top-notch dental precision.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {doctors.map((doc, idx) => (
                    <GlassCard key={idx} delay={idx * 0.2} className="text-center group overflow-hidden py-10">
                        {/* Avatar placeholder with glowing effects */}
                        <div className="relative w-36 h-36 mx-auto mb-6 rounded-full p-1 bg-gradient-to-b from-clinic-cyan to-clinic-purple neon-box-glow-purple">
                            <div className="w-full h-full bg-clinic-deep-blue rounded-full overflow-hidden flex items-center justify-center relative">
                                {/* Simulated floating avatar reflection */}
                                <motion.div
                                    animate={{ y: [0, -5, 0], opacity: [0.3, 0.6, 0.3] }}
                                    transition={{ duration: 4, repeat: Infinity, delay: idx * 0.5, ease: "easeInOut" }}
                                    className="w-[120%] h-[120%] bg-white/5 absolute rounded-full blur-md"
                                />
                                <span className="text-5xl font-extralight tracking-widest text-white/40 select-none relative z-10">{doc.initials}</span>
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold mb-2 group-hover:text-clinic-cyan transition-colors">{doc.name}</h3>
                        <p className="text-clinic-purple font-medium mb-5">{doc.spec}</p>
                        <div className="w-12 h-1 bg-white/20 mx-auto rounded-full group-hover:bg-clinic-cyan transition-all group-hover:w-24 duration-300" />
                    </GlassCard>
                ))}
            </div>
        </AnimatedSection>
    );
}
